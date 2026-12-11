import { Resend } from "resend";
import type { AppLoadContext } from "react-router";
import { BUSINESS } from "~/data/site";
import { getContent, type Lang } from "~/for-sale/content";
import type { Inquiry } from "~/for-sale/inquiry";

type BookingData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  room: string;
  checkIn: string;
  checkOut: string;
  specialRequests?: string;
};

function getResendClient(context: AppLoadContext) {
  const resendApiKey = context.cloudflare.env.RESEND_API_KEY;

  if (!resendApiKey) {
    throw new Error("Missing Resend API key in environment variables");
  }

  return new Resend(resendApiKey);
}

/** Guest-supplied values land in an HTML email, so escape before interpolating. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string) {
  return `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`;
}

export async function sendBookingEmail(
  bookingData: BookingData,
  context: AppLoadContext
) {
  const resend = getResendClient(context);
  const guest = `${bookingData.firstName} ${bookingData.lastName}`;

  const { data, error } = await resend.emails.send({
    from: "Clavet Motor Inn Bookings <book@clavethotel.com>",
    to: ["management@clavethotel.com"],
    replyTo: bookingData.email,
    subject: `New Booking Request - ${guest}`,
    html: [
      "<h2>New Booking Request</h2>",
      row("Guest", guest),
      row("Email", bookingData.email),
      row("Phone", bookingData.phone),
      row("Room Type", bookingData.room),
      row("Check-in", bookingData.checkIn),
      row("Check-out", bookingData.checkOut),
      bookingData.specialRequests
        ? row("Special Requests", bookingData.specialRequests)
        : "",
    ].join("\n"),
  });

  if (error) {
    console.error("Resend error:", error);
    return Response.json(
      { error: "Failed to send booking email." },
      { status: 502 }
    );
  }

  return Response.json(data);
}

/** Throws when the email could not be sent. */
export async function sendInquiryEmail(
  inquiry: Inquiry,
  lang: Lang,
  context: AppLoadContext
) {
  const resend = getResendClient(context);
  const label = getContent("en").form;
  const ownerInbox = context.cloudflare.env.SALE_INQUIRY_BCC;

  if (!ownerInbox) {
    console.error("SALE_INQUIRY_BCC is not set: only management@ gets this");
  }

  const { error } = await resend.emails.send({
    from: "Clavet Motor Inn Sale <book@clavethotel.com>",
    to: [BUSINESS.email],
    // Blind copy, so the private address isn't shown in the shared inbox.
    bcc: ownerInbox ? [ownerInbox] : undefined,
    replyTo: inquiry.email,
    subject: `Sale inquiry: ${inquiry.name.replace(/\s+/g, " ")}`,
    html: [
      "<h2>New inquiry about buying the business</h2>",
      row("Name", inquiry.name),
      row("Email", inquiry.email),
      row("Phone", inquiry.phone),
      row("Location", inquiry.location),
      row("Canadian citizen or PR", label[inquiry.residency]),
      row("Funds available", label.funds[inquiry.funds]),
      row("Hospitality or bar experience", label[inquiry.experience]),
      inquiry.experienceNote
        ? row("Experience note", inquiry.experienceNote)
        : "",
      row("Timeline", label.timeline[inquiry.timeline]),
      row("Agreed to sign an NDA", "Yes"),
      row("Page language", getContent(lang).languageName),
    ].join("\n"),
  });

  if (error) {
    throw new Error(`Resend: ${error.message}`);
  }
}
