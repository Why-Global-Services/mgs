"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";
import { ScrollReveal } from "./ScrollReveal";

type Status = "idle" | "saving" | "success" | "error";

const googleSheetsWebhookUrl =
  "https://script.google.com/macros/s/AKfycbxcqG_2e4hck6HSDfAsmIX17DdlN2gy9IGyhuw58oQNKbJ2bq_OTyncJNUFN6ny5U_HDQ/exec";

/* Shared styles */
const labelClass =
  "grid gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#9a1827]";

const fieldClass =
  "min-h-11 w-full rounded-lg border border-[#072338]/15 bg-[#f8faf9] px-3.5 py-2.5 font-[inherit] normal-case text-[#072338] outline-none transition placeholder:text-[#072338]/40 focus:border-[#9a1827] focus:bg-white focus:ring-2 focus:ring-[#9a1827]/15";

export function AdmissionsForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("saving");
    setMessage("");

    const form = event.currentTarget;

    const data = Object.fromEntries(
      new FormData(form).entries()
    );

    const row = {
      "Submitted At": new Date().toISOString(),
      "Parent Name": String(data.parentName || "").trim(),
      "Student Name": String(data.studentName || "").trim(),
      Phone: String(data.phone || "").trim(),
      Email: String(data.email || "").trim(),
      Grade: String(data.grade || "").trim(),
      Curriculum: String(data.curriculum || "").trim(),
      "Preferred Action": String(data.preferredAction || "").trim(),
      Message: String(data.message || "").trim(),
    };

    try {
      await fetch(googleSheetsWebhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(row),
      });

      form.reset();

      setStatus("success");
      setMessage(
        "Thank you! Your admission inquiry has been received. Our team will contact you shortly."
      );
    } catch {
      setStatus("error");
      setMessage(
        "Something went wrong. Please try again or call our admissions office."
      );
    }
  }

  return (
    <section
      className="relative overflow-hidden bg-[#f7f0e7] py-16 text-[#072338] sm:py-20 lg:py-24"
      id="admissions"
    >
      {/* Decorative background elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#c59139]/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#9a1827]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

            {/* Left Content */}
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9a1827] sm:text-[12px]">
                Admissions 2026 - 2027
              </p>

              <h2 className="mt-3 font-serif text-[34px] font-bold leading-[1.12] text-[#072338] sm:text-[44px] lg:text-[48px]">
                Begin Your Inquiry
              </h2>

              <div className="my-5 h-[3px] w-14 rounded-full bg-[#c59139]" />

              <p className="text-[15px] leading-[1.8] text-[#072338]/75 sm:text-[16px]">
                Take the first step toward world-class international
                education at Maharishi Global School. Our admissions
                team is available to guide you through programme choices,
                schedule a campus tour, and assist with your application.
              </p>

              {/* Download Brochure and Call */}
              {/* <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#9a1827]/30 bg-white px-6 text-[12px] font-bold uppercase tracking-wider text-[#9a1827] shadow-sm transition hover:border-[#9a1827] hover:bg-[#9a1827] hover:text-white"
                  download
                  href="/assets/mgs-brochure.pdf"
                >
                  <span>Download Brochure</span>

                  <span className="transition-transform duration-200 group-hover:translate-y-0.5">
                    ↓
                  </span>
                </a>

                <a
                  href="tel:+919994499850"
                  className="text-[13px] font-bold text-[#9a1827] hover:underline"
                >
                  Call +91 9994499851
                </a>
              </div> */}

              {/* Brochure QR Code */}
              {/* PMR Campus QR Code */}
<div className="mt-6 flex items-center gap-4 rounded-xl border border-[#e9dfd1] bg-white/80 p-4 shadow-sm sm:max-w-md">
  <div className="shrink-0 rounded-lg border border-[#e9dfd1] bg-white p-2">
    <Image
      src="/assets/qrcode.jpeg"
      alt="PMR Campus location QR code"
      width={110}
      height={110}
      className="h-[110px] w-[110px] object-contain"
    />
  </div>

  <div>
    <h3 className="text-sm font-bold text-[#072338]">
      Explore Our PMR Campus
    </h3>

    <p className="mt-2 text-sm leading-6 text-[#072338]/70">
      Scan the QR code to find our campus location
      and get directions.
    </p>

    <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#9a1827]">
      Scan to Visit →
    </p>
  </div>
</div>
            </div>

            {/* Right Form Card */}
            <div className="rounded-2xl border border-[#e9dfd1] border-t-4 border-t-[#9a1827] bg-white p-6 shadow-[0_20px_50px_rgba(7,35,56,0.12)] sm:p-8 lg:p-10">

              <form
                className="grid gap-4 sm:grid-cols-2"
                onSubmit={handleSubmit}
              >
                <label className={labelClass}>
                  Parent Name *

                  <input
                    className={fieldClass}
                    name="parentName"
                    placeholder="Enter full name"
                    required
                  />
                </label>

                <label className={labelClass}>
                  Student Name *

                  <input
                    className={fieldClass}
                    name="studentName"
                    placeholder="Enter student's name"
                    required
                  />
                </label>

                <label className={labelClass}>
                  Phone Number *

                  <input
                    className={fieldClass}
                    name="phone"
                    placeholder="+91 "
                    required
                    type="tel"
                  />
                </label>

                <label className={labelClass}>
                  Email Address *

                  <input
                    className={fieldClass}
                    name="email"
                    placeholder="name@example.com"
                    required
                    type="email"
                  />
                </label>

                <label className={labelClass}>
                  Grade Applying For *

                  <select
                    className={fieldClass}
                    name="grade"
                    required
                    defaultValue=""
                  >
                    <option disabled value="">
                      Select grade
                    </option>

                    <option>Early Years</option>
                    <option>Primary</option>
                    <option>Middle School</option>
                    <option>Senior School</option>
                  </select>
                </label>

                <label className={labelClass}>
                  Preferred Curriculum *

                  <select
                    className={fieldClass}
                    name="curriculum"
                    required
                    defaultValue=""
                  >
                    <option disabled value="">
                      Select curriculum
                    </option>

                    <option>IB Pathway</option>
                    <option>Cambridge Pathway</option>
                    <option>Need Guidance</option>
                  </select>
                </label>

                <label className={`${labelClass} sm:col-span-2`}>
                  Preferred Action *

                  <select
                    className={fieldClass}
                    name="preferredAction"
                    required
                    defaultValue=""
                  >
                    <option disabled value="">
                      Select action
                    </option>

                    <option>Book campus visit</option>
                    <option>Schedule a call</option>
                    <option>Purchase application form</option>
                  </select>
                </label>

                <label className={`${labelClass} sm:col-span-2`}>
                  Questions / Message

                  <textarea
                    rows={3}
                    className={`${fieldClass} resize-y`}
                    name="message"
                    placeholder="Tell us about your child's learning needs..."
                  />
                </label>

                {/* Submit Button */}
                <button
                  className="group mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#9a1827] px-8 text-[13px] font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-[#7f1320] active:scale-[0.98] disabled:opacity-50 sm:col-span-2"
                  disabled={status === "saving"}
                  type="submit"
                >
                  <span>
                    {status === "saving"
                      ? "Submitting Inquiry..."
                      : "Submit Inquiry"}
                  </span>

                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </button>

                {/* Success / Error Message */}
                {message ? (
                  <p
                    className={`mt-2 text-center text-[14px] font-semibold sm:col-span-2 ${
                      status === "success"
                        ? "text-[#0f6b3a]"
                        : "text-red-600"
                    }`}
                  >
                    {message}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}