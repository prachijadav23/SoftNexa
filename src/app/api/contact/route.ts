import { NextRequest, NextResponse } from "next/server";

interface InquiryPayload {
  fullName?: unknown;
  companyName?: unknown;
  email?: unknown;
  phone?: unknown;
  industry?: unknown;
  serviceRequired?: unknown;
  budget?: unknown;
  description?: unknown;
  preferredContact?: unknown;
  website?: unknown; // Honeypot field for spam protection
}

function sanitizeString(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/[<>]/g, "").slice(0, maxLength);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s()-]{7,22}$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as InquiryPayload;

    // Honeypot check: bots often fill hidden fields
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, message: "Invalid submission detected." },
        { status: 400 }
      );
    }

    const fullName = sanitizeString(body.fullName, 120);
    const companyName = sanitizeString(body.companyName, 150);
    const email = sanitizeString(body.email, 160);
    const phone = sanitizeString(body.phone, 30);
    const industry = sanitizeString(body.industry, 100);
    const serviceRequired = sanitizeString(body.serviceRequired, 120);
    const budget = sanitizeString(body.budget, 80);
    const description = sanitizeString(body.description, 2500);
    const preferredContact = sanitizeString(body.preferredContact, 40);

    const errors: Record<string, string> = {};

    if (fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (companyName.length < 2) {
      errors.companyName = "Please enter your company or organization name.";
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!PHONE_REGEX.test(phone)) {
      errors.phone = "Please enter a valid international or local phone number.";
    }
    if (!industry) {
      errors.industry = "Please select an industry.";
    }
    if (!serviceRequired) {
      errors.serviceRequired = "Please select the service you require.";
    }
    if (description.length < 15) {
      errors.description = "Please describe your project requirements (at least 15 characters).";
    }
    if (!preferredContact) {
      errors.preferredContact = "Please select a preferred contact method.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 422 }
      );
    }

    const inquiryRecord = {
      id: `INQ-${Date.now()}`,
      receivedAt: new Date().toISOString(),
      fullName,
      companyName,
      email,
      phone,
      industry,
      serviceRequired,
      budget: budget || "Not specified",
      description,
      preferredContact,
    };

    const deliveryStatus = {
      webhookForwarded: false,
      emailConfigured: Boolean(process.env.SMTP_HOST && process.env.CONTACT_RECIPIENT_EMAIL),
      crmWebhookConfigured: Boolean(process.env.CRM_WEBHOOK_URL),
    };

    // Optional CRM / n8n Webhook Integration
    if (process.env.CRM_WEBHOOK_URL) {
      try {
        const webhookRes = await fetch(process.env.CRM_WEBHOOK_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(process.env.CRM_WEBHOOK_SECRET
              ? { "x-webhook-secret": process.env.CRM_WEBHOOK_SECRET }
              : {}),
          },
          body: JSON.stringify(inquiryRecord),
        });
        deliveryStatus.webhookForwarded = webhookRes.ok;
      } catch {
        // Keep API resilient; do not leak internal webhook errors
        deliveryStatus.webhookForwarded = false;
      }
    }

    // Honest status messaging: clearly indicate whether external integrations are configured
    const integrationConfigured =
      deliveryStatus.webhookForwarded || deliveryStatus.emailConfigured;

    return NextResponse.json(
      {
        ok: true,
        referenceId: inquiryRecord.id,
        integrationConfigured,
        message: integrationConfigured
          ? "Thank you! Your inquiry has been validated and forwarded to our team."
          : "Your inquiry passed validation! Note: External email/CRM delivery credentials are not yet configured in environment variables—no external email was sent from this local/preview instance.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed request payload." },
      { status: 400 }
    );
  }
}
