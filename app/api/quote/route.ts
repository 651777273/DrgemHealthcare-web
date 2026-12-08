import { NextResponse } from "next/server";

interface QuoteRequestBody {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  organization?: unknown;
  addressLine1?: unknown;
  city?: unknown;
  state?: unknown;
  postalCode?: unknown;
  country?: unknown;
  dialCode?: unknown;
  phone?: unknown;
  productInterests?: unknown;
  message?: unknown;
  gdprConsent?: unknown;
}

function readTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: QuoteRequestBody;
  try {
    body = (await request.json()) as QuoteRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const firstName = readTrimmedString(body.firstName);
  const lastName = readTrimmedString(body.lastName);
  const email = readTrimmedString(body.email);
  const organization = readTrimmedString(body.organization);
  const addressLine1 = readTrimmedString(body.addressLine1);
  const city = readTrimmedString(body.city);
  const state = readTrimmedString(body.state);
  const postalCode = readTrimmedString(body.postalCode);
  const country = readTrimmedString(body.country);
  const dialCode = readTrimmedString(body.dialCode) || "+82";
  const phone = readTrimmedString(body.phone);
  const message = readTrimmedString(body.message);
  const gdprConsent = body.gdprConsent === true;

  const productInterests = Array.isArray(body.productInterests)
    ? body.productInterests
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  const errors: Record<string, string> = {};

  if (!firstName) errors.firstName = "First name is required.";
  if (!lastName) errors.lastName = "Last name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "A valid email address is required.";
  }
  if (!organization) {
    errors.organization = "Hospital / Clinic / Company is required.";
  }
  if (!addressLine1) errors.addressLine1 = "Address Line 1 is required.";
  if (!city) errors.city = "City is required.";
  if (!state) errors.state = "State / Province / Region is required.";
  if (!postalCode) errors.postalCode = "ZIP / Postal code is required.";
  if (!country) errors.country = "Country is required.";
  if (!phone) errors.phone = "Phone number is required.";
  if (productInterests.length === 0) {
    errors.productInterests = "Please select at least one product interest.";
  }
  if (!message) errors.message = "Comment or message is required.";
  if (!gdprConsent) {
    errors.gdprConsent = "GDPR privacy consent is required.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please complete all required fields.",
        errors,
      },
      { status: 400 }
    );
  }

  const referenceId = `DRG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      message: "Your quote inquiry has been received.",
      summary: {
        fullName: `${firstName} ${lastName}`,
        email,
        organization,
        address: `${addressLine1}, ${city}, ${state} ${postalCode}`,
        country,
        phone: `${dialCode} ${phone}`,
        productInterests,
      },
    },
    { status: 200 }
  );
}
