import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SocialLinks } from '@/components/common/SocialLinks';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PROFILE_DATA } from '@/data/profile';
import type {
  ContactFormErrors,
  ContactFormValues,
  ContactSubmitStatus,
} from '@/types/portfolio';
import { cn } from '@/utils/cn';
import { hasValidationErrors, validateContactForm } from '@/utils/validation';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdegrzzp';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactSubmitStatus>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL?.trim() || FORMSPREE_ENDPOINT;

  const handleChange =
    (field: keyof ContactFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));

      if (errors[field]) {
        setErrors((prev) => {
          const updated = { ...prev };
          delete updated[field];
          return updated;
        });
      }

      if (status === 'error' || status === 'success') {
        setStatus('idle');
        setFeedbackMessage('');
      }
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMessage('Please review and fix the highlighted form fields.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch(contactApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.fullName.trim(),
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          _subject: values.subject.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = (await response.json().catch(() => null)) as {
          errors?: Array<{ message?: string }>;
        } | null;
        const apiError = errorData?.errors
          ?.map((err) => err.message)
          .filter(Boolean)
          .join(', ');
        throw new Error(apiError || `Request failed with status ${response.status}`);
      }

      setStatus('success');
      setFeedbackMessage(
        'Thank you for reaching out. Your message has been submitted successfully.'
      );
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch (error) {
      setStatus('error');
      const details = error instanceof Error && error.message ? ` (${error.message})` : '';
      setFeedbackMessage(
        `Unable to send your message right now${details}. Please email ${PROFILE_DATA.email} directly.`
      );
    }
  };

  const inputBaseClass =
    'w-full rounded-xl border bg-[#080B16]/75 px-3.5 py-3 text-base text-[#F8FAFC] placeholder:text-[#8491A8] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#38BDF8] sm:px-4 sm:text-[15px]';

  return (
    <section id="contact" className="section-spacing">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Connect and Explore"
            highlight="Opportunities"
            subtitle="Interested in discussing data analytics opportunities, projects, or professional collaborations? Feel free to get in touch."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5" delay={0.05}>
            <GlassCard padding="lg" className="flex h-full flex-col justify-between">
              <div>
                <h3 className="text-card-title font-semibold text-[#F8FAFC]">
                  Contact Information
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C2D6]">
                  Open to entry-level Data Analyst roles, analytics internships, and collaborative
                  projects.
                </p>

                <ul className="mt-6 space-y-3.5 sm:space-y-4">
                  <li>
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      className="group flex min-h-[44px] items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 transition-colors duration-200 hover:border-[#38BDF8]/40 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:gap-3.5 sm:p-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#7C83FF]/15 text-[#38BDF8]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] tracking-wider text-[#8491A8] uppercase">
                          Email
                        </p>
                        <p className="mt-0.5 break-all text-sm font-medium text-[#F8FAFC] group-hover:text-[#38BDF8]">
                          {PROFILE_DATA.email}
                        </p>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a
                      href={`tel:${PROFILE_DATA.phone.replace(/\s+/g, '')}`}
                      className="group flex min-h-[44px] items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 transition-colors duration-200 hover:border-[#38BDF8]/40 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:gap-3.5 sm:p-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#7C83FF]/15 text-[#38BDF8]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] tracking-wider text-[#8491A8] uppercase">
                          Phone
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[#F8FAFC] group-hover:text-[#38BDF8]">
                          {PROFILE_DATA.phone}
                        </p>
                      </div>
                    </a>
                  </li>

                  <li>
                    <div className="flex min-h-[44px] items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 sm:gap-3.5 sm:p-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#7C83FF]/15 text-[#38BDF8]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] tracking-wider text-[#8491A8] uppercase">
                          Location
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">
                          {PROFILE_DATA.location}
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-7 border-t border-white/[0.08] pt-5">
                <p className="font-mono text-xs tracking-wider text-[#8491A8] uppercase">
                  Professional Profiles
                </p>
                <div className="mt-3">
                  <SocialLinks variant="pill" size="sm" />
                </div>
              </div>
            </GlassCard>
          </Reveal>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <GlassCard padding="lg" className="h-full">
              <h3 className="text-card-title font-semibold text-[#F8FAFC]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#8491A8]">
                All fields are required.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={handleChange('fullName')}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
                      placeholder="Your full name"
                      className={cn(
                        inputBaseClass,
                        errors.fullName
                          ? 'border-rose-400/70'
                          : 'border-white/[0.12] hover:border-white/[0.22]'
                      )}
                    />
                    {errors.fullName ? (
                      <p
                        id="contact-full-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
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
                      onChange={handleChange('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className={cn(
                        inputBaseClass,
                        errors.email
                          ? 'border-rose-400/70'
                          : 'border-white/[0.12] hover:border-white/[0.22]'
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={handleChange('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Data Analyst Opportunity / Collaboration"
                    className={cn(
                      inputBaseClass,
                      errors.subject
                        ? 'border-rose-400/70'
                        : 'border-white/[0.12] hover:border-white/[0.22]'
                    )}
                  />
                  {errors.subject ? (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-[#F8FAFC]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={handleChange('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details about the role, project, or inquiry..."
                    className={cn(
                      inputBaseClass,
                      'resize-y',
                      errors.message
                        ? 'border-rose-400/70'
                        : 'border-white/[0.12] hover:border-white/[0.22]'
                    )}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {feedbackMessage ? (
                  <div
                    role={status === 'error' ? 'alert' : 'status'}
                    className={cn(
                      'flex items-start gap-2.5 rounded-xl border p-3.5 text-sm',
                      status === 'success'
                        ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                        : 'border-amber-400/35 bg-amber-500/10 text-amber-200'
                    )}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <p className="leading-relaxed">{feedbackMessage}</p>
                  </div>
                ) : null}

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'submitting'}
                    rightIcon={<Send className="h-4 w-4" aria-hidden="true" />}
                    className="w-full sm:w-auto"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
