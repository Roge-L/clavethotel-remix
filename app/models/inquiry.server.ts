import type { AppLoadContext } from "react-router";
import type { Lang } from "~/for-sale/content";
import type { Inquiry } from "~/for-sale/inquiry";
import { sendInquiryEmail } from "./email.server";

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS sale_inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  language TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  residency TEXT NOT NULL,
  funds TEXT NOT NULL,
  experience TEXT NOT NULL,
  experience_note TEXT NOT NULL DEFAULT '',
  timeline TEXT NOT NULL,
  -- 0 means the email did not go out: follow up by hand.
  emailed INTEGER NOT NULL DEFAULT 0
)`;

/** Saves a copy in D1. Returns the row id, or null if it could not be saved. */
async function saveInquiry(
  db: D1Database | undefined,
  inquiry: Inquiry,
  lang: Lang
): Promise<number | null> {
  if (!db) {
    console.error("INQUIRIES_DB is not bound: no copy of this inquiry is kept");
    return null;
  }
  try {
    const insert = db
      .prepare(
        `INSERT INTO sale_inquiries
           (language, name, email, phone, location, residency, funds,
            experience, experience_note, timeline)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        lang,
        inquiry.name,
        inquiry.email,
        inquiry.phone,
        inquiry.location,
        inquiry.residency,
        inquiry.funds,
        inquiry.experience,
        inquiry.experienceNote,
        inquiry.timeline
      );
    const [, result] = await db.batch([db.prepare(CREATE_TABLE), insert]);
    return result.meta.last_row_id;
  } catch (error) {
    console.error("Could not save the sale inquiry:", error);
    return null;
  }
}

/**
 * Keeps a copy, then emails it. True when at least one of the two worked: the
 * buyer should only be asked to try again if we really have nothing.
 */
export async function submitInquiry(
  inquiry: Inquiry,
  lang: Lang,
  context: AppLoadContext
): Promise<boolean> {
  const db = context.cloudflare.env.INQUIRIES_DB;
  const id = await saveInquiry(db, inquiry, lang);

  let emailed = false;
  try {
    await sendInquiryEmail(inquiry, lang, context);
    emailed = true;
  } catch (error) {
    console.error("Could not email the sale inquiry:", error);
  }

  // Rows left at emailed = 0 are the ones to follow up by hand.
  if (emailed && db && id !== null) {
    try {
      await db
        .prepare("UPDATE sale_inquiries SET emailed = 1 WHERE id = ?")
        .bind(id)
        .run();
    } catch (error) {
      console.error("Could not mark the sale inquiry as emailed:", error);
    }
  }

  return id !== null || emailed;
}
