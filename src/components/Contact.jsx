import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  CLASS_OPTIONS,
  SITE_CONFIG,
  SUBJECT_OPTIONS,
} from '../data/siteData';

const INITIAL_FORM = {
  parentName: '',
  studentName: '',
  phone: '',
  studentClass: '',
  subject: '',
  message: '',
};

export default function Contact({ selectedSubject }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Sync subject whenever user clicks a course card's "Enquire" button
  useEffect(() => {
    if (selectedSubject) {
      setForm((prev) => ({ ...prev, subject: selectedSubject }));
      setSubmitted(false);
    }
  }, [selectedSubject]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.parentName.trim()) next.parentName = 'Please enter parent / guardian name.';
    if (!form.studentName.trim()) next.studentName = 'Please enter student name.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Please enter a valid 10-digit phone number.';
    if (!form.studentClass) next.studentClass = 'Please select the student’s class.';
    if (!form.subject) next.subject = 'Please select an interested subject.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const buildWhatsAppUrl = () => {
    const text = [
      `Hello ${SITE_CONFIG.brandName},`,
      `I would like to make an admission enquiry:`,
      `• Parent Name: ${form.parentName}`,
      `• Student Name: ${form.studentName}`,
      `• Phone: ${form.phone}`,
      `• Class: ${form.studentClass}`,
      `• Interested Subject: ${form.subject}`,
      form.message ? `• Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const inputBase =
    'mt-2 w-full rounded-xl border bg-[#071B3A] px-4 py-3 text-sm text-white placeholder-[#CBD5E1]/50 transition-colors focus:border-[#FACC15] focus:outline-none focus:ring-2 focus:ring-[#FACC15]/25';

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#102B55] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15] sm:text-sm">
            Admissions Open
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Admission &amp; Contact
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Reach out for batch timings, fee guidance, or a personal academic
            consultation at {SITE_CONFIG.brandName}, Nagercoil.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left column — Admission Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="rounded-3xl border border-white/10 bg-[#132E55] p-6 shadow-card sm:p-8 lg:col-span-7"
          >
            <div className="mb-6">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Admission Enquiry Form
              </h3>
              <p className="mt-1.5 text-sm text-[#CBD5E1]">
                Fill in the details below and we will get back to you promptly.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl border border-[#FACC15]/40 bg-[#071B3A] p-6 text-center sm:p-8"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FACC15] text-[#071B3A]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </span>
                <h4 className="mt-5 font-display text-xl font-bold text-white">
                  Enquiry Prepared Successfully
                </h4>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
                  Thank you, <strong className="text-white">{form.parentName}</strong>!
                  Your enquiry for <strong className="text-white">{form.studentName}</strong>{' '}
                  ({form.studentClass} — {form.subject}) is ready.
                </p>
                <p className="mt-2 text-xs text-[#CBD5E1]/80">
                  Demo note: Connect a backend endpoint or email service to store
                  submissions automatically. You can also send this enquiry
                  instantly on WhatsApp below.
                </p>

                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FACC15] px-6 py-3 text-sm font-bold text-[#071B3A] shadow-yellowGlow transition-colors hover:bg-[#EAB308]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-white/20 bg-[#102B55] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FACC15] hover:text-[#FACC15]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Parent Name */}
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-sm font-semibold text-white"
                    >
                      Parent Name <span className="text-[#FACC15]">*</span>
                    </label>
                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      value={form.parentName}
                      onChange={handleChange}
                      placeholder="Enter parent / guardian name"
                      className={`${inputBase} ${
                        errors.parentName ? 'border-[#FACC15]' : 'border-white/15'
                      }`}
                    />
                    {errors.parentName && (
                      <p className="mt-1.5 text-xs font-medium text-[#FACC15]">
                        {errors.parentName}
                      </p>
                    )}
                  </div>

                  {/* Student Name */}
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-sm font-semibold text-white"
                    >
                      Student Name <span className="text-[#FACC15]">*</span>
                    </label>
                    <input
                      id="studentName"
                      name="studentName"
                      type="text"
                      value={form.studentName}
                      onChange={handleChange}
                      placeholder="Enter student name"
                      className={`${inputBase} ${
                        errors.studentName ? 'border-[#FACC15]' : 'border-white/15'
                      }`}
                    />
                    {errors.studentName && (
                      <p className="mt-1.5 text-xs font-medium text-[#FACC15]">
                        {errors.studentName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-white"
                    >
                      Phone Number <span className="text-[#FACC15]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`${inputBase} ${
                        errors.phone ? 'border-[#FACC15]' : 'border-white/15'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-[#FACC15]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Class */}
                  <div>
                    <label
                      htmlFor="studentClass"
                      className="block text-sm font-semibold text-white"
                    >
                      Class <span className="text-[#FACC15]">*</span>
                    </label>
                    <select
                      id="studentClass"
                      name="studentClass"
                      value={form.studentClass}
                      onChange={handleChange}
                      className={`${inputBase} ${
                        errors.studentClass ? 'border-[#FACC15]' : 'border-white/15'
                      }`}
                    >
                      <option value="">Select class</option>
                      {CLASS_OPTIONS.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                    {errors.studentClass && (
                      <p className="mt-1.5 text-xs font-medium text-[#FACC15]">
                        {errors.studentClass}
                      </p>
                    )}
                  </div>
                </div>

                {/* Interested Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-white"
                  >
                    Interested Subject <span className="text-[#FACC15]">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={`${inputBase} ${
                      errors.subject ? 'border-[#FACC15]' : 'border-white/15'
                    }`}
                  >
                    <option value="">Select subject</option>
                    {SUBJECT_OPTIONS.map((subj) => (
                      <option key={subj} value={subj}>
                        {subj}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p className="mt-1.5 text-xs font-medium text-[#FACC15]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-white"
                  >
                    Message <span className="text-[#CBD5E1]/70">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share preferred batch timing, board syllabus, or any specific questions..."
                    className={`${inputBase} resize-none border-white/15`}
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FACC15] px-7 py-3.5 text-sm font-bold text-[#071B3A] shadow-yellowGlow transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAB308] sm:text-base"
                >
                  <span>Submit Admission Enquiry</span>
                  <Send
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </form>
            )}
          </motion.div>

          {/* Right column — Contact Details + Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* Contact info card */}
            <div className="rounded-3xl border border-white/10 bg-[#132E55] p-6 shadow-card sm:p-7">
              <h3 className="font-display text-xl font-bold text-white">
                Centre Details
              </h3>
              <p className="mt-1 text-xs text-[#CBD5E1]">
                Update placeholder phone, email, and street address inside{' '}
                <code className="rounded bg-[#071B3A] px-1.5 py-0.5 text-[#FACC15]">
                  src/data/siteData.js
                </code>
                .
              </p>

              <ul className="mt-6 space-y-5 text-sm text-[#CBD5E1]">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071B3A] text-[#FACC15] ring-1 ring-[#FACC15]/25">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Address</p>
                    <p className="mt-0.5 leading-relaxed">{SITE_CONFIG.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071B3A] text-[#FACC15] ring-1 ring-[#FACC15]/25">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Phone / WhatsApp</p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-0.5 inline-block transition-colors hover:text-[#FACC15]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071B3A] text-[#FACC15] ring-1 ring-[#FACC15]/25">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-0.5 inline-block break-all transition-colors hover:text-[#FACC15]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071B3A] text-[#FACC15] ring-1 ring-[#FACC15]/25">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Class Timings</p>
                    <p className="mt-0.5 leading-relaxed">{SITE_CONFIG.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Maps embed card */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#132E55] shadow-card">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                  <span className="font-display text-sm font-bold text-white">
                    Find Us in Nagercoil
                  </span>
                </div>
                <a
                  href={SITE_CONFIG.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#FACC15] transition-colors hover:text-[#EAB308]"
                >
                  <span>Open Map</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="relative h-64 w-full bg-[#071B3A]">
                <iframe
                  title="WIN Tuition Centre Nagercoil Location Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
