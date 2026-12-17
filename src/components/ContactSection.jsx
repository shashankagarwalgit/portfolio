import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import ConnectWithoutContactRoundedIcon from '@mui/icons-material/ConnectWithoutContactRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { M3SectionHeader, M3Button, M3IconButton } from './M3Primitives';

const ContactSection = ({ personalData, onNotify }) => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submittedData, setSubmittedData] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      onNotify?.(`Copied ${personalData.email}`);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify?.(`Email: ${personalData.email}`);
    }
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );
    return `mailto:${personalData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      message: formState.message.trim(),
    };
    if (!trimmed.name || !trimmed.email || !trimmed.message) return;

    setSubmittedData(trimmed);
    onNotify?.('Message prepared — choose Open Email App or Copy');
  };

  const handleCopyMessage = async () => {
    if (!submittedData) return;
    const text = `To: ${personalData.email}\nFrom: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      onNotify?.('Message copied to clipboard');
    } catch {
      onNotify?.('Unable to access clipboard');
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="pt-20 pb-28 md:pb-14 sm:pt-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <M3SectionHeader
          eyebrow="Get In Touch"
          icon={ConnectWithoutContactRoundedIcon}
          title="Let's Connect"
          subtitle="Whether you have an engineering inquiry, software project, or professional collaboration — feel free to reach out."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Tonal Contact Info Card */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.05, 0.7, 0.1, 1] }}
            className="lg:col-span-5 m3-card-elevated p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)] mb-2">
                Contact Information
              </h3>
              <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] leading-relaxed mb-6">
                Reach out directly via email or connect through professional platforms.
              </p>

              {/* Quick Copy Email Box */}
              <div className="p-4 rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)] border border-[var(--md-sys-color-outline-variant)] mb-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)] mb-1">
                  Direct Email
                </p>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs sm:text-sm font-semibold text-[var(--md-sys-color-on-surface)] select-all truncate">
                    {personalData.email}
                  </span>
                  <M3IconButton
                    onClick={handleCopyEmail}
                    ariaLabel="Copy email address"
                    title="Copy Email"
                    className="!w-9 !h-9 shrink-0"
                  >
                    {copied ? (
                      <CheckRoundedIcon sx={{ fontSize: 17, color: 'var(--md-sys-color-primary)' }} />
                    ) : (
                      <ContentCopyRoundedIcon sx={{ fontSize: 17 }} />
                    )}
                  </M3IconButton>
                </div>
              </div>

              {/* Channel List */}
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)] mb-2">
                  Connect Online
                </p>

                {[
                  {
                    label: 'Send Direct Email',
                    sub: personalData.email,
                    href: `mailto:${personalData.email}`,
                    Icon: EmailRoundedIcon,
                    external: false,
                    tone: 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]',
                  },
                  {
                    label: 'LinkedIn Profile',
                    sub: 'linkedin.com/in/shashankagarwalme',
                    href: personalData.linkedin,
                    Icon: LinkedInIcon,
                    external: true,
                    tone: 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]',
                  },
                  {
                    label: 'GitHub Repositories',
                    sub: 'github.com/shashankagarwalgit',
                    href: personalData.github,
                    Icon: GitHubIcon,
                    external: true,
                    tone: 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]',
                  },
                  {
                    label: 'Personal Domain',
                    sub: 'shashankag.co.in',
                    href: personalData.domain,
                    Icon: LanguageRoundedIcon,
                    external: true,
                    tone: 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]',
                  },
                ].map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="m3-state-layer flex items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--md-sys-color-surface-container-lowest)]/80 border border-[var(--md-sys-color-outline-variant)]/60 hover:border-[var(--md-sys-color-primary)]/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0 relative z-10">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${channel.tone}`}
                      >
                        {React.createElement(channel.Icon, { sx: { fontSize: 19 } })}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--md-sys-color-on-surface)] leading-tight">
                          {channel.label}
                        </p>
                        <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] truncate">
                          {channel.sub}
                        </p>
                      </div>
                    </div>
                    <ArrowOutwardRoundedIcon
                      sx={{ fontSize: 17 }}
                      className="text-[var(--md-sys-color-on-surface-variant)] relative z-10 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Motion.div>

          {/* Right Outlined M3 Form Card */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.05, 0.7, 0.1, 1] }}
            className="lg:col-span-7 m3-card-outlined p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--md-sys-color-on-surface)] mb-1.5">
                Send a Message
              </h3>
              <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] mb-7">
                Compose a message below to prepare a pre-filled email or copy directly.
              </p>

              {submittedData ? (
                <div className="p-6 sm:p-7 rounded-3xl bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] mx-auto flex items-center justify-center">
                    <CheckRoundedIcon sx={{ fontSize: 24 }} />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-[var(--md-sys-color-on-surface)]">
                      Message Ready to Send
                    </h4>
                    <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] mt-1">
                      Launch your default email app with everything pre-filled, or copy your formatted message.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <M3Button variant="filled" size="md" href={buildMailtoHref(submittedData)}>
                      <EmailRoundedIcon sx={{ fontSize: 18 }} />
                      <span>Open Email App</span>
                    </M3Button>
                    <M3Button variant="tonal" size="md" onClick={handleCopyMessage}>
                      <ContentCopyRoundedIcon sx={{ fontSize: 17 }} />
                      <span>Copy Message</span>
                    </M3Button>
                    <M3Button variant="text" size="md" onClick={handleReset}>
                      Edit / New
                    </M3Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="m3-field-group">
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder=" "
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="m3-field-input"
                    />
                    <label htmlFor="contact-name" className="m3-field-label">
                      Your Name
                    </label>
                  </div>

                  <div className="m3-field-group">
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder=" "
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="m3-field-input"
                    />
                    <label htmlFor="contact-email" className="m3-field-label">
                      Email Address
                    </label>
                  </div>

                  <div className="m3-field-group">
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder=" "
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="m3-field-input resize-none"
                    />
                    <label htmlFor="contact-message" className="m3-field-label">
                      Your Message
                    </label>
                  </div>

                  <M3Button type="submit" variant="filled" size="lg" className="w-full">
                    <span>Compose &amp; Send</span>
                    <SendRoundedIcon sx={{ fontSize: 18 }} />
                  </M3Button>
                </form>
              )}
            </div>
          </Motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-[var(--md-sys-color-outline-variant)]/70 text-center text-sm font-medium text-[var(--md-sys-color-on-surface-variant)]">
          <p>© 2026 Shashank Agarwal.</p>
        </footer>
      </div>
    </section>
  );
};

export default ContactSection;
