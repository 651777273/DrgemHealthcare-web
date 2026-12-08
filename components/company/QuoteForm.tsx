"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckIcon } from "@/components/ui/Icons";
import { REQUEST_QUOTE_DATA } from "@/lib/data/company";

interface QuoteFormState {
  firstName: string;
  lastName: string;
  email: string;
  organization: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  dialCode: string;
  phone: string;
  productInterests: string[];
  message: string;
  gdprConsent: boolean;
}

interface QuoteSubmitResponse {
  ok: boolean;
  referenceId?: string;
  receivedAt?: string;
  message?: string;
  errors?: Record<string, string>;
  summary?: {
    fullName: string;
    email: string;
    organization: string;
    country: string;
    productInterests: string[];
  };
}

const INITIAL_STATE: QuoteFormState = {
  firstName: "",
  lastName: "",
  email: "",
  organization: "",
  addressLine1: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  dialCode: "+82",
  phone: "",
  productInterests: [],
  message: "",
  gdprConsent: false,
};

const COUNTRY_TO_DIAL: Record<string, string> = {
  "United States": "+1",
  Canada: "+1",
  "Republic of Korea": "+82",
  India: "+91",
  "United Kingdom": "+44",
  Germany: "+49",
  France: "+33",
  Spain: "+34",
  Italy: "+39",
  Netherlands: "+31",
  Poland: "+48",
  Turkey: "+90",
  "Russian Federation": "+7",
  Japan: "+81",
  China: "+86",
  Taiwan: "+886",
  Thailand: "+66",
  "Viet Nam": "+84",
  Indonesia: "+62",
  Malaysia: "+60",
  Philippines: "+63",
  Singapore: "+65",
  Australia: "+61",
  "New Zealand": "+64",
  Brazil: "+55",
  Mexico: "+52",
  Argentina: "+54",
  Colombia: "+57",
  Chile: "+56",
  Peru: "+51",
  "United Arab Emirates": "+971",
  "Saudi Arabia": "+966",
  Egypt: "+20",
  "South Africa": "+27",
  Nigeria: "+234",
  Kenya: "+254",
};

const inputBaseClass =
  "w-full rounded-[4px] border border-[#CCCCCC] bg-white px-3.5 py-2.5 text-[15px] text-[#1a1a1a] placeholder:text-[#888888] transition-colors focus:border-[#00A0BC] focus:outline-none focus:ring-2 focus:ring-[#00A0BC]/20";

export function QuoteForm() {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] =
    useState<QuoteSubmitResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const updateField = <K extends keyof QuoteFormState>(
    key: K,
    value: QuoteFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleCountryChange = (country: string) => {
    const matchedDial = COUNTRY_TO_DIAL[country];
    setForm((prev) => ({
      ...prev,
      country,
      dialCode: matchedDial ?? prev.dialCode,
    }));
    if (errors.country) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.country;
        return next;
      });
    }
  };

  const toggleProductInterest = (option: string) => {
    setForm((prev) => {
      const exists = prev.productInterests.includes(option);
      const nextInterests = exists
        ? prev.productInterests.filter((item) => item !== option)
        : [...prev.productInterests, option];
      return { ...prev, productInterests: nextInterests };
    });
    if (errors.productInterests) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.productInterests;
        return next;
      });
    }
  };

  const validateClient = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};
    if (!form.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!form.lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.organization.trim()) {
      nextErrors.organization = "Hospital / Clinic / Company is required.";
    }
    if (!form.addressLine1.trim()) {
      nextErrors.addressLine1 = "Address Line 1 is required.";
    }
    if (!form.city.trim()) nextErrors.city = "City is required.";
    if (!form.state.trim()) {
      nextErrors.state = "State / Province / Region is required.";
    }
    if (!form.postalCode.trim()) {
      nextErrors.postalCode = "ZIP / Postal code is required.";
    }
    if (!form.country.trim()) nextErrors.country = "Please select a country.";
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (form.productInterests.length === 0) {
      nextErrors.productInterests =
        "Please select at least one product category.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Comment or message is required.";
    }
    if (!form.gdprConsent) {
      nextErrors.gdprConsent =
        "Please consent to the Privacy Policy agreement to submit.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as QuoteSubmitResponse;
      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(
          data.message ?? "Please review the highlighted fields and try again."
        );
        return;
      }

      setSubmittedResult(data);
      setErrors({});
    } catch {
      setSubmitError(
        "Unable to submit your request right now. Please try again shortly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedResult?.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[15px] border border-[#00A0BC]/30 bg-[#EBF7FA] p-8 md:p-10 text-center shadow-sm"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#00A0BC] text-white">
          <CheckIcon size={28} />
        </div>
        <h2 className="mt-5 font-poppins text-[24px] md:text-[28px] font-semibold text-[#2D376E]">
          Quote Request Received
        </h2>
        <p className="mx-auto mt-3 max-w-[540px] text-[15px] md:text-[16px] leading-[1.65] text-[#505050]">
          Thank you, {submittedResult.summary?.fullName}. Our global sales team
          has logged your inquiry and will reach out to{" "}
          <span className="font-medium text-[#2D376E]">
            {submittedResult.summary?.email}
          </span>{" "}
          as soon as possible.
        </p>

        <div className="mx-auto mt-6 max-w-[520px] rounded-[12px] bg-white p-5 text-left text-[14px] text-[#505050] shadow-xs">
          <div className="flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-2.5">
            <span className="font-semibold text-[#2D376E]">Reference ID</span>
            <span className="font-mono font-semibold text-[#00A0BC]">
              {submittedResult.referenceId}
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-2.5">
            <span className="font-semibold text-[#2D376E]">Organization</span>
            <span>{submittedResult.summary?.organization}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-2.5">
            <span className="font-semibold text-[#2D376E]">Country</span>
            <span>{submittedResult.summary?.country}</span>
          </div>
          <div className="mt-2.5">
            <span className="font-semibold text-[#2D376E]">
              Selected Products
            </span>
            <ul className="mt-1.5 list-disc pl-5 space-y-1">
              {submittedResult.summary?.productInterests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_STATE);
            setSubmittedResult(null);
            setErrors({});
          }}
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[#2D376E] px-8 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#00A0BC] cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submitError ? (
        <div
          role="alert"
          className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700"
        >
          {submitError}
        </div>
      ) : null}

      {/* Personal Information */}
      <fieldset className="space-y-3">
        <legend className="text-[15px] font-semibold text-[#1a1a1a]">
          Personal Information <span className="text-red-600">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-first-name" className="sr-only">
              First Name
            </label>
            <input
              id="quote-first-name"
              type="text"
              required
              placeholder="First Name"
              value={form.firstName}
              onChange={(e) => updateField("firstName", e.target.value)}
              className={inputBaseClass}
            />
            {errors.firstName ? (
              <p className="mt-1 text-[13px] text-red-600">
                {errors.firstName}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="quote-last-name" className="sr-only">
              Last Name
            </label>
            <input
              id="quote-last-name"
              type="text"
              required
              placeholder="Last Name"
              value={form.lastName}
              onChange={(e) => updateField("lastName", e.target.value)}
              className={inputBaseClass}
            />
            {errors.lastName ? (
              <p className="mt-1 text-[13px] text-red-600">{errors.lastName}</p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="quote-email" className="sr-only">
            Email Address
          </label>
          <input
            id="quote-email"
            type="email"
            required
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className={inputBaseClass}
          />
          {errors.email ? (
            <p className="mt-1 text-[13px] text-red-600">{errors.email}</p>
          ) : null}
        </div>
      </fieldset>

      {/* Hospital / Clinic / Company */}
      <div>
        <label
          htmlFor="quote-organization"
          className="mb-2 block text-[15px] font-semibold text-[#1a1a1a]"
        >
          Hospital / Clinic / Company <span className="text-red-600">*</span>
        </label>
        <input
          id="quote-organization"
          type="text"
          required
          placeholder="Name of Clinic or Hospital"
          value={form.organization}
          onChange={(e) => updateField("organization", e.target.value)}
          className={inputBaseClass}
        />
        {errors.organization ? (
          <p className="mt-1 text-[13px] text-red-600">{errors.organization}</p>
        ) : null}
      </div>

      {/* Address */}
      <fieldset className="space-y-3">
        <legend className="text-[15px] font-semibold text-[#1a1a1a]">
          Address <span className="text-red-600">*</span>
        </legend>
        <div>
          <label htmlFor="quote-address1" className="sr-only">
            Address Line 1
          </label>
          <input
            id="quote-address1"
            type="text"
            required
            placeholder="Address Line 1"
            value={form.addressLine1}
            onChange={(e) => updateField("addressLine1", e.target.value)}
            className={inputBaseClass}
          />
          {errors.addressLine1 ? (
            <p className="mt-1 text-[13px] text-red-600">
              {errors.addressLine1}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-city" className="sr-only">
              City
            </label>
            <input
              id="quote-city"
              type="text"
              required
              placeholder="City"
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              className={inputBaseClass}
            />
            {errors.city ? (
              <p className="mt-1 text-[13px] text-red-600">{errors.city}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="quote-state" className="sr-only">
              State / Province / Region
            </label>
            <input
              id="quote-state"
              type="text"
              required
              placeholder="State / Province / Region"
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              className={inputBaseClass}
            />
            {errors.state ? (
              <p className="mt-1 text-[13px] text-red-600">{errors.state}</p>
            ) : null}
          </div>
        </div>

        <div className="sm:w-1/2 sm:pr-2">
          <label htmlFor="quote-postal" className="sr-only">
            ZIP / Postal
          </label>
          <input
            id="quote-postal"
            type="text"
            required
            placeholder="ZIP / Postal"
            value={form.postalCode}
            onChange={(e) => updateField("postalCode", e.target.value)}
            className={inputBaseClass}
          />
          {errors.postalCode ? (
            <p className="mt-1 text-[13px] text-red-600">{errors.postalCode}</p>
          ) : null}
        </div>
      </fieldset>

      {/* Country */}
      <div>
        <label
          htmlFor="quote-country"
          className="mb-2 block text-[15px] font-semibold text-[#1a1a1a]"
        >
          Country <span className="text-red-600">*</span>
        </label>
        <select
          id="quote-country"
          required
          value={form.country}
          onChange={(e) => handleCountryChange(e.target.value)}
          className={inputBaseClass}
        >
          <option value="">Select Country</option>
          {REQUEST_QUOTE_DATA.countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
        {errors.country ? (
          <p className="mt-1 text-[13px] text-red-600">{errors.country}</p>
        ) : null}
      </div>

      {/* Phone with country dial code selector */}
      <div>
        <label
          htmlFor="quote-phone"
          className="mb-2 block text-[15px] font-semibold text-[#1a1a1a]"
        >
          Phone <span className="text-red-600">*</span>
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="quote-dial-code" className="sr-only">
            Country Dial Code
          </label>
          <select
            id="quote-dial-code"
            value={form.dialCode}
            onChange={(e) => updateField("dialCode", e.target.value)}
            className="rounded-[4px] border border-[#CCCCCC] bg-white px-3 py-2.5 text-[14px] text-[#1a1a1a] focus:border-[#00A0BC] focus:outline-none focus:ring-2 focus:ring-[#00A0BC]/20 sm:w-[220px] shrink-0"
          >
            {REQUEST_QUOTE_DATA.dialCodeOptions.map((item) => (
              <option key={`${item.country}-${item.dialCode}`} value={item.dialCode}>
                {item.dialCode} ({item.country})
              </option>
            ))}
          </select>
          <input
            id="quote-phone"
            type="tel"
            required
            placeholder="131 2345 6789"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className={inputBaseClass}
          />
        </div>
        {errors.phone ? (
          <p className="mt-1 text-[13px] text-red-600">{errors.phone}</p>
        ) : null}
      </div>

      {/* Product Interest checkboxes */}
      <fieldset>
        <legend className="mb-3 text-[15px] font-semibold text-[#1a1a1a]">
          What kind of products are you interested in?{" "}
          <span className="text-red-600">*</span>
        </legend>
        <div className="space-y-2.5">
          {REQUEST_QUOTE_DATA.productInterestOptions.map((option) => {
            const checked = form.productInterests.includes(option);
            return (
              <label
                key={option}
                className="flex cursor-pointer items-start gap-2.5 text-[14.5px] text-[#333333] select-none"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleProductInterest(option)}
                  className="mt-1 h-4 w-4 rounded border-[#CCCCCC] text-[#00A0BC] accent-[#00A0BC]"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
        {errors.productInterests ? (
          <p className="mt-1.5 text-[13px] text-red-600">
            {errors.productInterests}
          </p>
        ) : null}
      </fieldset>

      {/* Comment or Message */}
      <div>
        <label
          htmlFor="quote-message"
          className="mb-2 block text-[15px] font-semibold text-[#1a1a1a]"
        >
          Comment or Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="quote-message"
          rows={5}
          required
          placeholder="Please provide details about your specific requirements or interests."
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          className={inputBaseClass}
        />
        {errors.message ? (
          <p className="mt-1 text-[13px] text-red-600">{errors.message}</p>
        ) : null}
      </div>

      {/* GDPR Agreement */}
      <div>
        <p className="mb-2 text-[15px] font-semibold text-[#1a1a1a]">
          GDPR Agreement <span className="text-red-600">*</span>
        </p>
        <label className="flex cursor-pointer items-start gap-2.5 text-[14.5px] text-[#333333] select-none">
          <input
            type="checkbox"
            checked={form.gdprConsent}
            onChange={(e) => updateField("gdprConsent", e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-[#CCCCCC] text-[#00A0BC] accent-[#00A0BC]"
          />
          <span>
            {REQUEST_QUOTE_DATA.consentText}{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#00A0BC] underline hover:text-[#2D376E]"
            >
              Privacy Policy
            </Link>
          </span>
        </label>
        {errors.gdprConsent ? (
          <p className="mt-1.5 text-[13px] text-red-600">
            {errors.gdprConsent}
          </p>
        ) : null}
      </div>

      {/* Submit */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-w-[160px] items-center justify-center rounded-full bg-[#2D376E] px-9 py-3.5 font-poppins text-[15.5px] font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#00A0BC] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
