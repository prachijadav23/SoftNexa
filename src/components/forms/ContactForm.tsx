"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { cn } from "@/lib/utils";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  serviceRequired: string;
  budget: string;
  description: string;
  preferredContact: string;
  website: string; // Honeypot
}

const initialForm: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  industry: "",
  serviceRequired: "",
  budget: "",
  description: "",
  preferredContact: "Email",
  website: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s()-]{7,22}$/;

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
    referenceId?: string;
  } | null>(null);

  const validateClient = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) nextErrors.fullName = "Full name is required.";
    if (form.companyName.trim().length < 2) nextErrors.companyName = "Company name is required.";
    if (!EMAIL_REGEX.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!PHONE_REGEX.test(form.phone.trim()))
      nextErrors.phone = "Enter a valid phone number (7–22 digits/symbols).";
    if (!form.industry) nextErrors.industry = "Please select your industry.";
    if (!form.serviceRequired) nextErrors.serviceRequired = "Please select a service.";
    if (form.description.trim().length < 15)
      nextErrors.description = "Please provide at least 15 characters about your project.";
    if (!form.preferredContact) nextErrors.preferredContact = "Select a preferred contact method.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setResult({
          type: "error",
          message: data.message || "Unable to submit your inquiry. Please check the form.",
        });
      } else {
        setResult({
          type: "success",
          message: data.message,
          referenceId: data.referenceId,
        });
        setForm(initialForm);
      }
    } catch {
      setResult({
        type: "error",
        message: "Network error while submitting your inquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    cn(
      "mt-1.5 block w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2",
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
        : "border-slate-300 focus:border-[#2563EB] focus:ring-blue-100"
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field hidden from screen readers and users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      {result && (
        <div
          role="alert"
          className={cn(
            "flex items-start gap-3 rounded-xl border p-4 text-sm",
            result.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          )}
        >
          {result.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          )}
          <div>
            <p className="font-medium">{result.message}</p>
            {result.referenceId && (
              <p className="mt-1 text-xs font-mono text-emerald-700">
                Reference ID: {result.referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-[#0F172A]">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={handleChange}
            className={inputClass("fullName")}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-[#0F172A]">
            Company Name <span className="text-red-500">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            placeholder="Your organization"
            value={form.companyName}
            onChange={handleChange}
            className={inputClass("companyName")}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#0F172A]">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="name@company.com"
            value={form.email}
            onChange={handleChange}
            className={inputClass("email")}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[#0F172A]">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={handleChange}
            className={inputClass("phone")}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="industry" className="block text-sm font-medium text-[#0F172A]">
            Industry <span className="text-red-500">*</span>
          </label>
          <select
            id="industry"
            name="industry"
            required
            value={form.industry}
            onChange={handleChange}
            className={inputClass("industry")}
          >
            <option value="">Select your industry</option>
            {industries.map((ind) => (
              <option key={ind.id} value={ind.name}>
                {ind.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
          {errors.industry && <p className="mt-1 text-xs text-red-600">{errors.industry}</p>}
        </div>

        <div>
          <label htmlFor="serviceRequired" className="block text-sm font-medium text-[#0F172A]">
            Service Required <span className="text-red-500">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            required
            value={form.serviceRequired}
            onChange={handleChange}
            className={inputClass("serviceRequired")}
          >
            <option value="">Select a service</option>
            {services.map((srv) => (
              <option key={srv.slug} value={srv.title}>
                {srv.title}
              </option>
            ))}
            <option value="Multiple / Custom Consultation">Multiple / Custom Consultation</option>
          </select>
          {errors.serviceRequired && (
            <p className="mt-1 text-xs text-red-600">{errors.serviceRequired}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-[#0F172A]">
            Project Budget <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className={inputClass("budget")}
          >
            <option value="">Prefer to discuss</option>
            <option value="Under ₹1,00,000 / $1,500">Under ₹1,00,000 / $1,500</option>
            <option value="₹1,00,000 – ₹3,00,000 / $1,500 – $4,000">
              ₹1,00,000 – ₹3,00,000 / $1,500 – $4,000
            </option>
            <option value="₹3,00,000 – ₹8,00,000 / $4,000 – $10,000">
              ₹3,00,000 – ₹8,00,000 / $4,000 – $10,000
            </option>
            <option value="₹8,00,000+ / $10,000+">₹8,00,000+ / $10,000+</option>
          </select>
        </div>

        <div>
          <label htmlFor="preferredContact" className="block text-sm font-medium text-[#0F172A]">
            Preferred Contact Method <span className="text-red-500">*</span>
          </label>
          <select
            id="preferredContact"
            name="preferredContact"
            required
            value={form.preferredContact}
            onChange={handleChange}
            className={inputClass("preferredContact")}
          >
            <option value="Email">Email</option>
            <option value="Phone Call">Phone Call</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Video Meeting">Video Meeting</option>
          </select>
          {errors.preferredContact && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredContact}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-[#0F172A]">
          Project Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          placeholder="Tell us about your current workflow challenges, goals, and timeline..."
          value={form.description}
          onChange={handleChange}
          className={inputClass("description")}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-600">{errors.description}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Inquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Project Inquiry
          </>
        )}
      </button>
    </form>
  );
}
