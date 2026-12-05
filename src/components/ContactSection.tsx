import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildMailtoUrl,
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';

const TOPIC_OPTIONS = [
  'AI Engineer / Applied AI Opportunity',
  'Forward Deployed Engineer (FDE) Role',
  'Generative AI / Multi-Agent Collaboration',
  'Cloud Automation / Technical Discussion',
];

type SubmitStatus =
  | 'idle'
  | 'submitting'
  | 'delivered'
  | 'unconfigured'
  | 'error';

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    topic: TOPIC_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const formEndpoint = (
    import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined
  )?.trim();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage('');

    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus('idle');
      return;
    }

    setErrors({});

    if (!formEndpoint) {
      setStatus('unconfigured');
      return;
    }

    try {
      setStatus('submitting');
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          topic: values.topic.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Delivery endpoint responded with HTTP ${response.status}.`);
      }

      setStatus('delivered');
      setValues({
        name: '',
        email: '',
        topic: TOPIC_OPTIONS[0],
        message: '',
      });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to send message through the configured endpoint.',
      );
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
  }

  async function handleCopyFormattedMessage() {
    const formatted = `To: ${PROFILE.email}\nSubject: [Portfolio Inquiry] ${values.topic} — ${values.name}\n\nFrom: ${values.name} (${values.email})\n\n${values.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard may be restricted
    }
  }

  const mailtoHref = buildMailtoUrl(PROFILE.email, values);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-white/[0.06] bg-[#090D16] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Heading & direct channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#60A5FA]">10. Contact</p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Let&apos;s Build Something Intelligent.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#A8B5C9]">
              I&apos;m interested in AI engineering opportunities, Forward
              Deployed Engineering roles, and collaborations involving
              Generative AI, multi-agent systems, and cloud-native applications.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-8">
              {/* Email */}
              <div className="flex items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#0C1220] px-4 py-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-white transition-colors hover:text-[#60A5FA]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PROFILE.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy ${PROFILE.email} to clipboard`}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-md border border-white/[0.1] px-2.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-white/[0.22] hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0C1220] px-4 py-3.5 text-sm font-medium text-[#E6ECF5] transition-colors hover:border-white/[0.18] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  LinkedIn — Yogendran N
                </span>
                <ExternalLink className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
              </a>

              {/* GitHub */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0C1220] px-4 py-3.5 text-sm font-medium text-[#E6ECF5] transition-colors hover:border-white/[0.18] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  GitHub — github.com/yogetrx
                </span>
                <ExternalLink className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Validated contact form with honest configuration state */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-white/[0.09] bg-[#0C1220] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.07] pb-5">
                <h3 className="font-display text-lg font-semibold text-white">
                  Send a Message
                </h3>
                <p className="text-xs text-[#7C8BA1]">
                  {formEndpoint
                    ? 'Direct delivery endpoint connected'
                    : 'Form validates locally · Email service setup required for direct send'}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, name: event.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="e.g. Priya Sharma"
                    className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#070B14] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#FCA5A5]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, email: event.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#070B14] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#FCA5A5]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium text-[#CBD5E1]"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={values.topic}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, topic: event.target.value }));
                    if (errors.topic) {
                      setErrors((prev) => ({ ...prev, topic: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.topic)}
                  className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#070B14] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#3B82F6] focus:outline-none"
                >
                  {TOPIC_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#CBD5E1]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, message: event.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share context on the role, engineering problem, or collaboration you have in mind."
                  className="mt-2 w-full resize-y rounded-lg border border-white/[0.1] bg-[#070B14] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[#FCA5A5]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest feedback notices */}
              {status === 'unconfigured' && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-[#3B82F6]/35 bg-[#101B33] p-4 text-xs leading-relaxed text-[#CBD5E1]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        Email delivery service not configured yet
                      </p>
                      <p className="mt-1 text-[#B4C0D3]">
                        Your message passed validation, but no automated email
                        endpoint (<code className="font-mono text-white">VITE_CONTACT_FORM_ENDPOINT</code>) is
                        configured in this deployment—so nothing was sent over
                        the network. You can send it immediately using your
                        email client or copy the formatted message below.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2.5">
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          Open in Email Client
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyFormattedMessage}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/[0.14] bg-[#0B101C] px-3 py-1.5 text-xs font-medium text-[#E6ECF5] transition-colors hover:border-white/[0.26]"
                        >
                          {copiedMessage ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                              Message Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy Message
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {status === 'delivered' && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-emerald-500/35 bg-emerald-950/35 p-4 text-xs leading-relaxed text-emerald-200"
                >
                  Message delivered successfully. Thank you for reaching out—I
                  will respond via email shortly.
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-red-500/35 bg-red-950/35 p-4 text-xs leading-relaxed text-red-200"
                >
                  <p className="font-semibold text-white">
                    Could not submit to the configured email endpoint
                  </p>
                  <p className="mt-1">{errorMessage}</p>
                  <a
                    href={mailtoHref}
                    className="mt-2 inline-flex items-center gap-1.5 font-medium text-[#93C5FD] underline"
                  >
                    Send directly via email client instead
                  </a>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                <p className="text-xs text-[#64748B]">
                  Or email{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[#94A3B8] underline hover:text-white"
                  >
                    {PROFILE.email}
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
