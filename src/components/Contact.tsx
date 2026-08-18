import { type FormEvent, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
} from "./ui/icons";
import { site, serviceFormOptions } from "../config/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const contactInfo = [
  { icon: MapPin, label: "Office", value: site.contact.address },
  { icon: Phone, label: "Phone", value: site.contact.phone },
  { icon: Mail, label: "Email", value: site.contact.email },
  { icon: MessageCircle, label: "WhatsApp", value: site.contact.whatsapp },
  { icon: Clock, label: "Working Hours", value: site.contact.hours },
];

const inputClass =
  "w-full rounded-sm border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition-colors focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/30";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          description="Tell us about your requirements and our technical team will get back to you."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 rounded-sm border border-slate-200 bg-slate-50 p-5"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-accent-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-1 font-medium text-navy-900">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="relative mt-6 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm border border-slate-200 bg-slate-100">
                {site.contact.mapsEmbed ? (
                  <iframe
                    title="Office location map"
                    src={site.contact.mapsEmbed}
                    className="absolute inset-0 h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="p-6 text-center">
                    <MapPin
                      className="mx-auto h-8 w-8 text-slate-400"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-mono text-sm text-slate-500">
                      [GOOGLE MAPS EMBED]
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-sm border border-slate-200 bg-white p-7 shadow-sm sm:p-9"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2
                    className="h-14 w-14 text-accent-500"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 font-display text-2xl font-bold text-navy-900">
                    Thank You!
                  </h3>
                  <p className="mt-2 max-w-md text-slate-600">
                    Your inquiry has been received. Our technical team will
                    contact you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Full Name <span className="text-accent-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Your company"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Email <span className="text-accent-600">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+62 ..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Service Required
                      </label>
                      <select
                        id="service"
                        name="service"
                        className={inputClass}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {serviceFormOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="location"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Project Location
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        placeholder="City / area"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-navy-900"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Briefly describe your project or requirement..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent-500 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-600 sm:w-auto"
                  >
                    Send Inquiry
                    <Send className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
