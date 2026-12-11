import { useEffect, useRef } from "react";
import { Form, useNavigation } from "react-router";
import { BUSINESS } from "~/data/site";
import type { SaleContent } from "../content/types";
import {
  FUNDS,
  HONEYPOT,
  MAX_LENGTH,
  TIMELINES,
  type FieldName,
  type InquiryErrors,
  type InquiryValues,
} from "../inquiry";

export type InquiryResult = {
  errors: InquiryErrors;
  values: InquiryValues;
  sendFailed: boolean;
};

const INPUT =
  "block min-h-12 w-full rounded-md border bg-white px-3 py-2 text-base text-timber focus:outline-none focus:ring-2 focus:ring-prairie";

export function InquiryForm({
  t,
  result,
}: {
  t: SaleContent;
  result?: InquiryResult;
}) {
  const f = t.form;
  const sending = useNavigation().formMethod === "POST";
  const alertRef = useRef<HTMLDivElement>(null);
  const errors = result?.errors ?? {};
  const values = result?.values ?? {};

  // The button is at the bottom of a long form, so bring the problem into view.
  useEffect(() => {
    if (result) alertRef.current?.focus();
  }, [result]);

  const border = (field: FieldName) =>
    errors[field] ? "border-barn ring-1 ring-barn" : "border-timber-soft/50";
  const describe = (field: FieldName) =>
    errors[field]
      ? { "aria-invalid": true, "aria-describedby": `${field}-error` }
      : {};
  const error = (field: FieldName) => {
    const code = errors[field];
    return code ? (
      <p id={`${field}-error`} className="mt-1 text-sm font-semibold text-barn">
        {f.errors[code]}
      </p>
    ) : null;
  };

  const text = (
    field: keyof typeof MAX_LENGTH,
    props: React.InputHTMLAttributes<HTMLInputElement>
  ) => (
    <div>
      <label htmlFor={field} className="mb-1 block font-semibold">
        {f.labels[field]}
      </label>
      <input
        id={field}
        name={field}
        maxLength={MAX_LENGTH[field]}
        required
        defaultValue={values[field]}
        className={`${INPUT} ${border(field)}`}
        {...describe(field)}
        {...props}
      />
      {error(field)}
    </div>
  );

  const select = (
    field: "funds" | "timeline",
    options: { value: string; label: string }[]
  ) => (
    <div>
      <label htmlFor={field} className="mb-1 block font-semibold">
        {f.labels[field]}
      </label>
      <select
        id={field}
        name={field}
        required
        defaultValue={values[field] ?? ""}
        className={`${INPUT} ${border(field)}`}
        {...describe(field)}
      >
        <option value="" disabled>
          {f.choose}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error(field)}
    </div>
  );

  const yesNo = (field: "residency" | "experience") => (
    <fieldset {...describe(field)}>
      <legend className="mb-1 font-semibold">{f.labels[field]}</legend>
      <div className="grid grid-cols-2 gap-3">
        {(["yes", "no"] as const).map((value) => (
          <label
            key={value}
            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border bg-white px-3 ${border(
              field
            )}`}
          >
            <input
              type="radio"
              name={field}
              value={value}
              required
              defaultChecked={values[field] === value}
              className="h-5 w-5 accent-prairie"
            />
            {f[value]}
          </label>
        ))}
      </div>
      {error(field)}
    </fieldset>
  );

  return (
    <Form method="post" className="space-y-5" preventScrollReset>
      {result ? (
        <div
          ref={alertRef}
          role="alert"
          tabIndex={-1}
          className="rounded-md border-2 border-barn bg-white p-4 font-semibold text-barn"
        >
          {result.sendFailed ? (
            <>
              {f.sendFailed}{" "}
              <a href={`mailto:${BUSINESS.email}`} className="underline">
                {BUSINESS.email}
              </a>
            </>
          ) : (
            f.fixErrors
          )}
        </div>
      ) : null}

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {text("name", { autoComplete: "name" })}
      <div className="grid gap-5 md:grid-cols-2">
        {text("email", {
          type: "email",
          autoComplete: "email",
          spellCheck: false,
        })}
        {text("phone", { type: "tel", autoComplete: "tel" })}
      </div>
      {text("location", {
        autoComplete: "address-level2",
        placeholder: f.locationHint,
      })}
      {yesNo("residency")}
      {select(
        "funds",
        FUNDS.map((value) => ({ value, label: f.funds[value] }))
      )}
      {yesNo("experience")}
      <div>
        <label htmlFor="experienceNote" className="mb-1 block font-semibold">
          {f.labels.experienceNote}{" "}
          <span className="font-normal text-timber-soft">({f.optional})</span>
        </label>
        <textarea
          id="experienceNote"
          name="experienceNote"
          rows={2}
          maxLength={MAX_LENGTH.experienceNote}
          placeholder={f.hospitalityNote}
          defaultValue={values.experienceNote}
          className={`${INPUT} ${border("experienceNote")}`}
          {...describe("experienceNote")}
        />
        {error("experienceNote")}
      </div>
      {select(
        "timeline",
        TIMELINES.map((value) => ({ value, label: f.timeline[value] }))
      )}

      <div>
        <label
          className={`flex cursor-pointer items-start gap-3 rounded-md border bg-white p-4 ${border(
            "nda"
          )}`}
        >
          <input
            type="checkbox"
            name="nda"
            value="yes"
            required
            defaultChecked={values.nda === "yes"}
            className="mt-0.5 h-5 w-5 shrink-0 accent-prairie"
            {...describe("nda")}
          />
          {f.nda}
        </label>
        {error("nda")}
      </div>

      <button
        type="submit"
        disabled={sending}
        className="min-h-14 w-full rounded-md bg-barn px-6 py-3 text-lg font-bold text-white hover:bg-barn-dark disabled:opacity-70"
      >
        {sending ? f.sending : f.submit}
      </button>
      <p className="text-sm text-timber-soft">{f.privacy}</p>
    </Form>
  );
}
