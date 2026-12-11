/** The inquiry form's fields and rules. Shared by the form and the server. */

export const FUNDS = [
  "under_50k",
  "50k_100k",
  "100k_150k",
  "150k_250k",
  "over_250k",
] as const;
export const TIMELINES = [
  "now",
  "3_months",
  "6_months",
  "12_months",
  "looking",
] as const;
const YES_NO = ["yes", "no"] as const;

export type Funds = (typeof FUNDS)[number];
export type Timeline = (typeof TIMELINES)[number];
type YesNo = (typeof YES_NO)[number];

export type Inquiry = {
  name: string;
  email: string;
  phone: string;
  location: string;
  residency: YesNo;
  funds: Funds;
  experience: YesNo;
  experienceNote: string;
  timeline: Timeline;
};

export type FieldName = keyof Inquiry | "nda";
export type ErrorCode =
  | "required"
  | "email"
  | "phone"
  | "choose"
  | "nda"
  | "tooLong";
export type InquiryErrors = Partial<Record<FieldName, ErrorCode>>;
export type InquiryValues = Partial<Record<FieldName, string>>;

/** Hidden from people. Only a bot fills it in. */
export const HONEYPOT = "website";

export const MAX_LENGTH = {
  name: 100,
  email: 200,
  phone: 40,
  location: 150,
  experienceNote: 1000,
} as const;

function oneOf<T extends string>(
  options: readonly T[],
  value: string
): value is T {
  return (options as readonly string[]).includes(value);
}

export function parseInquiry(
  form: FormData
):
  | { ok: true; inquiry: Inquiry }
  | { ok: false; errors: InquiryErrors; values: InquiryValues } {
  const read = (field: FieldName) => {
    const value = form.get(field);
    return typeof value === "string" ? value.trim() : "";
  };

  const name = read("name");
  const email = read("email");
  const phone = read("phone");
  const location = read("location");
  const residency = read("residency");
  const funds = read("funds");
  const experience = read("experience");
  const experienceNote = read("experienceNote");
  const timeline = read("timeline");
  const nda = read("nda");

  const errors: InquiryErrors = {};

  // Any script is fine in a name: many buyers will write theirs in Chinese.
  if (!name) errors.name = "required";
  if (!location) errors.location = "required";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "email";

  // 7 to 15 digits covers international numbers, not only Canadian ones.
  const digits = phone.replace(/\D/g, "").length;
  if (digits < 7 || digits > 15) errors.phone = "phone";

  for (const [field, max] of Object.entries(MAX_LENGTH)) {
    if (read(field as keyof typeof MAX_LENGTH).length > max) {
      errors[field as keyof typeof MAX_LENGTH] = "tooLong";
    }
  }

  if (nda !== "yes") errors.nda = "nda";
  if (!oneOf(YES_NO, residency)) errors.residency = "choose";
  if (!oneOf(FUNDS, funds)) errors.funds = "choose";
  if (!oneOf(YES_NO, experience)) errors.experience = "choose";
  if (!oneOf(TIMELINES, timeline)) errors.timeline = "choose";

  if (
    Object.keys(errors).length > 0 ||
    !oneOf(YES_NO, residency) ||
    !oneOf(FUNDS, funds) ||
    !oneOf(YES_NO, experience) ||
    !oneOf(TIMELINES, timeline)
  ) {
    return {
      ok: false,
      errors,
      values: {
        name,
        email,
        phone,
        location,
        residency,
        funds,
        experience,
        experienceNote,
        timeline,
        nda,
      },
    };
  }

  return {
    ok: true,
    inquiry: {
      name,
      email,
      phone,
      location,
      residency,
      funds,
      experience,
      experienceNote,
      timeline,
    },
  };
}
