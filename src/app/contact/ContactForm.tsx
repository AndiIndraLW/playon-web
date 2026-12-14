'use client';

import React, { useState, useRef, useEffect, useId } from 'react';
import styles from './page.module.css';

export interface ServiceOption {
  slug: string;
  label: string;
}

interface ContactFormProps {
  serviceOptions: ServiceOption[];
  initialServiceSlug?: string;
}

const STAGES = [
  { id: 1, title: 'Pilih Layanan & Skala Event' },
  { id: 2, title: 'Ceritakan Brief Event Kamu' },
  { id: 3, title: 'Data Kontak Kamu' },
] as const;

const SERVICE_DESCRIPTIONS: Record<string, string> = {
  'play-on-digital': 'Social media event, pre-hype, live coverage & post-recap.',
  'play-on-ground': 'Event organizer, show management & pengalaman on-ground.',
  'play-on-people': 'Community building, talent management & koordinasi KOL.',
  'play-on-creative': 'Konsep kreatif, art direction, copywriting & produksi konten.',
  'e-sports-arena-broadcast': 'Stadium broadcast graphics, live telemetry & HUD overlays.',
  'brand-experiences-motion': 'Motion identity, kinetic typography & multi-screen campaign.',
  '3d-stage-vfx-animation': 'Unreal Engine stage visuals, projection mapping & virtual sets.',
  'interactive-web-audio': 'WebGL experiences, digital products & spatial audio design.',
  'global-tournament-branding': 'Full-spectrum championship branding & opening ceremonies.',
};

const EVENT_SCALES = [
  { value: 'intimate', label: '< 500 Audiens', sub: 'Intimate / Activation' },
  { value: 'mid-scale', label: '500 – 2.500', sub: 'Festival / Corporate' },
  { value: 'arena', label: '2.500 – 10.000+', sub: 'Arena / Major Show' },
  { value: 'hybrid', label: 'Online / Hybrid', sub: 'Digital-First' },
];

const BRIEF_TEMPLATES = [
  {
    label: 'Brand Activation',
    text: 'Kami ingin menggelar brand activation dengan target audiens anak muda. Fokus kami adalah membangun pre-hype di social media, pengalaman booth/on-ground yang memorable, dan recap konten pasca event.',
  },
  {
    label: 'Festival / Konser',
    text: 'Kami merencanakan festival/show berskala besar dan membutuhkan partner untuk strategi campaign pre-on-post, show management di lapangan, serta aktivasi komunitas.',
  },
  {
    label: 'Esports & Arena',
    text: 'Kami menyelenggarakan turnamen esports dan membutuhkan paket branding turnamen, visual panggung/broadcast real-time, serta manajemen komunitas dan KOL gaming.',
  },
  {
    label: 'Launching Produk',
    text: 'Kami akan meluncurkan produk baru dengan event launching eksklusif. Kami butuh konsep kreatif, manajemen media/KOL, dan eksekusi acara yang selaras dengan positioning brand.',
  },
];

type ValidatedField = 'name' | 'email' | 'message';

interface TouchedMap {
  name: boolean;
  email: boolean;
  message: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({
  serviceOptions,
  initialServiceSlug,
}: ContactFormProps) {
  const formId = useId();
  const stageHeadingRef = useRef<HTMLHeadingElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasNavigatedRef = useRef(false);

  const matchedInitial = initialServiceSlug
    ? serviceOptions.find(
        (s) => s.slug.toLowerCase() === initialServiceSlug.toLowerCase()
      )?.slug
    : undefined;

  // Stage flow state (hidden — no step indicator UI shown)
  const [stage, setStage] = useState<number>(1);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  // Form values
  const [selectedServices, setSelectedServices] = useState<string[]>(
    matchedInitial ? [matchedInitial] : []
  );
  const [eventScale, setEventScale] = useState<string>('mid-scale');
  const [location, setLocation] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');

  // Validation & submission state
  const [touched, setTouched] = useState<TouchedMap>({
    name: false,
    email: false,
    message: false,
  });
  const [errors, setErrors] = useState<Partial<Record<ValidatedField, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (hasNavigatedRef.current) {
      stageHeadingRef.current?.focus();
    }
  }, [stage]);

  const announcePolite = (text: string, delay = 400) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setLiveAnnouncement('');
    announceTimerRef.current = setTimeout(() => {
      setLiveAnnouncement(text);
    }, delay);
  };

  const validateField = (field: ValidatedField, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Nama lengkap wajib diisi.';
      if (trimmed.length < 2) return 'Masukkan nama lengkap minimal 2 karakter.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Alamat email wajib diisi.';
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Masukkan alamat email yang valid dengan format kamu@brand.com.';
      }
    }
    if (field === 'message') {
      if (!trimmed) return 'Ceritakan kebutuhan event atau brief kamu.';
      if (trimmed.length < 20) {
        return 'Ceritakan detail brief minimal 20 karakter agar tim kami bisa menyiapkan pertanyaan yang tepat.';
      }
    }
    return undefined;
  };

  const handleBlur = (field: ValidatedField, value: string, fieldLabel: string) => {
    if (!value.trim() && !touched[field]) return;
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
    if (err) {
      announcePolite(`${fieldLabel}: Error: ${err}`);
    }
  };

  const handleChange = (
    field: ValidatedField,
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    setter(value);
    if (errors[field]) {
      const err = validateField(field, value);
      if (!err) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    }
  };

  const toggleService = (slug: string) => {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const applyBriefTemplate = (templateText: string) => {
    setMessage((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return templateText;
      if (trimmed.includes(templateText)) return prev;
      return `${trimmed}\n\n${templateText}`;
    });
    if (errors.message) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.message;
        return next;
      });
    }
    document.getElementById(`${formId}-message`)?.focus();
  };

  const goToStage = (targetStage: number) => {
    if (targetStage === stage || targetStage < 1 || targetStage > STAGES.length) return;

    if (stage === 2 && targetStage > 2) {
      const msgErr = validateField('message', message);
      if (msgErr) {
        setTouched((prev) => ({ ...prev, message: true }));
        setErrors((prev) => ({ ...prev, message: msgErr }));
        announcePolite(`Brief Event: Error: ${msgErr}`, 100);
        document.getElementById(`${formId}-message`)?.focus();
        return;
      }
    }

    hasNavigatedRef.current = true;
    setDirection(targetStage > stage ? 'forward' : 'backward');
    setStage(targetStage);
    setServerError(null);
  };

  const handleNext = () => {
    if (stage < STAGES.length) goToStage(stage + 1);
  };

  const handlePrev = () => {
    if (stage > 1) goToStage(stage - 1);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (stage < STAGES.length) {
      handleNext();
      return;
    }

    setServerError(null);

    const nextErrors: Partial<Record<ValidatedField, string>> = {};
    const nameErr = validateField('name', name);
    const emailErr = validateField('email', email);
    const msgErr = validateField('message', message);

    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (msgErr) nextErrors.message = msgErr;

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (msgErr && !nameErr && !emailErr) {
      goToStage(2);
      return;
    }

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidKey = (['name', 'email'] as const).find((k) => nextErrors[k]);
      if (firstInvalidKey) {
        document.getElementById(`${formId}-${firstInvalidKey}`)?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          services: selectedServices,
          eventScale,
          location,
          message,
          website: honeypot,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setServerError(
          data.message || 'Gagal mengirim brief. Silakan periksa data kamu dan coba lagi.'
        );
        return;
      }

      setSubmittedData({
        name: name.trim(),
        email: email.trim(),
        message: data.message,
      });
    } catch {
      setServerError(
        'Koneksi terganggu saat mengirim formulir. Silakan coba lagi atau hubungi kami langsung lewat WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    hasNavigatedRef.current = true;
    setStage(1);
    setDirection('backward');
    setSelectedServices(matchedInitial ? [matchedInitial] : []);
    setEventScale('mid-scale');
    setLocation('');
    setMessage('');
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setHoneypot('');
    setTouched({ name: false, email: false, message: false });
    setErrors({});
    setServerError(null);
    setSubmittedData(null);
    setLiveAnnouncement('');
  };

  const selectedServiceLabels = selectedServices
    .map((slug) => serviceOptions.find((s) => s.slug === slug)?.label || slug)
    .filter(Boolean);
  const selectedScaleLabel =
    EVENT_SCALES.find((s) => s.value === eventScale)?.label || '';

  const trimmedMsgLength = message.trim().length;
  const minChars = 20;
  const charProgress = Math.min(100, Math.round((trimmedMsgLength / minChars) * 100));
  const isBriefReady = trimmedMsgLength >= minChars;
  const progressPercent = Math.round((stage / STAGES.length) * 100);

  if (submittedData) {
    const waText = encodeURIComponent(
      `Halo PlayOn! Saya ${submittedData.name} baru saja mengirim brief lewat website (email: ${submittedData.email}).`
    );

    return (
      <div className={styles.successCanvas} role="status" aria-live="polite">
        <div className={styles.successIconWrap} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.successIcon}
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h3 className={styles.successTitle}>
          Terima kasih, {submittedData.name}.
        </h3>
        <p className={styles.successText}>{submittedData.message}</p>

        <div className={styles.successRecap}>
          {selectedServiceLabels.length > 0 && (
            <span className={styles.recapBadge}>{selectedServiceLabels.join(' • ')}</span>
          )}
          <span className={styles.recapBadge}>{selectedScaleLabel}</span>
        </div>

        <div className={styles.successActions}>
          <a
            href={`https://wa.me/6281234567890?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryBtn}
          >
            <span>Lanjut ke WhatsApp</span>
            <svg
              className={styles.btnIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className={styles.secondaryBtn}
          >
            Buat Brief Lainnya
          </button>
        </div>
      </div>
    );
  }

  const activeStage = STAGES[stage - 1];

  const nameId = `${formId}-name`;
  const nameErrId = `${formId}-name-error`;
  const emailId = `${formId}-email`;
  const emailHintId = `${formId}-email-hint`;
  const emailErrId = `${formId}-email-error`;
  const phoneId = `${formId}-phone`;
  const phoneHintId = `${formId}-phone-hint`;
  const companyId = `${formId}-company`;
  const locationId = `${formId}-location`;
  const messageId = `${formId}-message`;
  const messageHintId = `${formId}-message-hint`;
  const messageErrId = `${formId}-message-error`;

  const nameInvalid = Boolean(touched.name && errors.name);
  const emailInvalid = Boolean(touched.email && errors.email);
  const messageInvalid = Boolean(touched.message && errors.message);

  return (
    <div className={styles.formCanvas}>
      {/* Single polite live region for screen-reader error announcements */}
      <div aria-live="polite" className={styles.visuallyHidden}>
        {liveAnnouncement}
      </div>

      {/* Subtle hairline progress bar — no step labels or numbers */}
      <div className={styles.hairlineTrack} aria-hidden="true">
        <div
          className={styles.hairlineFill}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <form
        action="/api/contact"
        method="POST"
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={`${formId}-stage-heading`}
        className={styles.form}
      >
        {/* Honeypot anti-spam field */}
        <div className={styles.visuallyHidden} aria-hidden="true">
          <label htmlFor={`${formId}-website`}>Website</label>
          <input
            id={`${formId}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Active Stage Viewport (inactive stages stay unmounted and out of Tab order) */}
        <div
          key={stage}
          className={`${styles.stageBody} ${
            direction === 'forward' ? styles.stepEnterForward : styles.stepEnterBackward
          }`}
        >
          <h3
            ref={stageHeadingRef}
            id={`${formId}-stage-heading`}
            tabIndex={-1}
            className={styles.stageHeading}
          >
            {activeStage.title}
          </h3>

          {/* ───────── STAGE 1: SERVICES & AUDIENCE SCALE ───────── */}
          {stage === 1 && (
            <div className={styles.stageContent}>
              <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>
                  Layanan yang dibutuhkan{' '}
                  <span className={styles.optionalTag}>(Bisa pilih lebih dari satu)</span>
                </legend>
                <div className={styles.editorialList}>
                  {serviceOptions.map((service) => {
                    const checked = selectedServices.includes(service.slug);
                    const svcId = `${formId}-svc-${service.slug}`;
                    const desc =
                      SERVICE_DESCRIPTIONS[service.slug] ||
                      'Strategi terintegrasi & eksekusi berkualitas bersama tim PlayOn.';

                    return (
                      <div key={service.slug} className={styles.editorialRowWrap}>
                        <input
                          id={svcId}
                          type="checkbox"
                          name="services"
                          value={service.slug}
                          checked={checked}
                          onChange={() => toggleService(service.slug)}
                          className={`${styles.visuallyHidden} ${styles.editorialCheckInput}`}
                        />
                        <label htmlFor={svcId} className={styles.editorialRow}>
                          <div className={styles.editorialRowCopy}>
                            <span className={styles.editorialRowTitle}>{service.label}</span>
                            <span className={styles.editorialRowDesc}>{desc}</span>
                          </div>
                          <span className={styles.editorialToggle} aria-hidden="true">
                            {checked ? '✓' : '+'}
                          </span>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>Estimasi Skala Audiens / Format</legend>
                <div className={styles.pillGrid}>
                  {EVENT_SCALES.map((scale) => {
                    const isSelected = eventScale === scale.value;
                    const scaleId = `${formId}-scale-${scale.value}`;
                    return (
                      <div key={scale.value}>
                        <input
                          id={scaleId}
                          type="radio"
                          name="eventScale"
                          value={scale.value}
                          checked={isSelected}
                          onChange={() => setEventScale(scale.value)}
                          className={`${styles.visuallyHidden} ${styles.pillRadioInput}`}
                        />
                        <label htmlFor={scaleId} className={styles.pillLabel}>
                          <span>{scale.label}</span>
                          <span className={styles.pillSub}>· {scale.sub}</span>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          )}

          {/* ───────── STAGE 2: BRIEF & LOCATION ───────── */}
          {stage === 2 && (
            <div className={styles.stageContent}>
              <div className={styles.templateInline}>
                <span className={styles.templateLabel}>Isi cepat dengan template:</span>
                <div className={styles.templateChips}>
                  {BRIEF_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.label}
                      type="button"
                      onClick={() => applyBriefTemplate(tpl.text)}
                      className={styles.templateChip}
                    >
                      <span aria-hidden="true">+</span>
                      <span>{tpl.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor={messageId} className={styles.label}>
                  Brief / Kebutuhan Event{' '}
                  <span className={styles.requiredMark} aria-hidden="true">*</span>
                </label>
                <span id={messageHintId} className={styles.hint}>
                  Minimal 20 karakter — sebutkan nama event, tujuan utama, atau tantangan yang ingin diselesaikan.
                </span>
                <textarea
                  id={messageId}
                  name="message"
                  required
                  minLength={20}
                  maxLength={3000}
                  rows={5}
                  placeholder="Contoh: Kami berencana menggelar festival musik & aktivasi brand di Q3 di Surabaya..."
                  value={message}
                  onChange={(e) => handleChange('message', e.target.value, setMessage)}
                  onBlur={() => handleBlur('message', message, 'Brief Event')}
                  aria-invalid={messageInvalid ? 'true' : 'false'}
                  aria-describedby={
                    messageInvalid ? `${messageHintId} ${messageErrId}` : messageHintId
                  }
                  className={`${styles.underlineTextarea} ${
                    messageInvalid ? styles.inputInvalid : ''
                  }`}
                />

                <div className={styles.charMeterRow}>
                  <div className={styles.charMeterTrack} aria-hidden="true">
                    <div
                      className={`${styles.charMeterFill} ${
                        isBriefReady ? styles.charMeterReady : ''
                      }`}
                      style={{ width: `${charProgress}%` }}
                    />
                  </div>
                  <span
                    className={`${styles.charCountText} ${
                      isBriefReady ? styles.charCountReady : ''
                    }`}
                  >
                    {isBriefReady
                      ? `✓ ${trimmedMsgLength} karakter — Siap lanjut`
                      : `${trimmedMsgLength} / ${minChars} karakter minimum`}
                  </span>
                </div>

                {messageInvalid && (
                  <div id={messageErrId} className={styles.errorMsg}>
                    <span role="img" aria-label="Error" className={styles.errorIcon}>
                      !
                    </span>
                    <span>{errors.message}</span>
                  </div>
                )}
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor={locationId} className={styles.label}>
                  Kota / Lokasi Event <span className={styles.optionalTag}>(Opsional)</span>
                </label>
                <input
                  id={locationId}
                  name="location"
                  type="text"
                  maxLength={120}
                  enterKeyHint="next"
                  placeholder="Surabaya, Jakarta, Bali, atau Online"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={styles.underlineInput}
                />
              </div>
            </div>
          )}

          {/* ───────── STAGE 3: CONTACT DETAILS ───────── */}
          {stage === 3 && (
            <div className={styles.stageContent}>
              <div className={styles.fieldRowTwo}>
                <div className={styles.fieldGroup}>
                  <label htmlFor={nameId} className={styles.label}>
                    Nama Lengkap <span className={styles.requiredMark} aria-hidden="true">*</span>
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Nadya Pratama"
                    value={name}
                    onChange={(e) => handleChange('name', e.target.value, setName)}
                    onBlur={() => handleBlur('name', name, 'Nama Lengkap')}
                    aria-invalid={nameInvalid ? 'true' : 'false'}
                    aria-describedby={nameInvalid ? nameErrId : undefined}
                    className={`${styles.underlineInput} ${
                      nameInvalid ? styles.inputInvalid : ''
                    }`}
                  />
                  {nameInvalid && (
                    <div id={nameErrId} className={styles.errorMsg}>
                      <span role="img" aria-label="Error" className={styles.errorIcon}>
                        !
                      </span>
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor={emailId} className={styles.label}>
                    Email Kerja / Pribadi{' '}
                    <span className={styles.requiredMark} aria-hidden="true">*</span>
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="kamu@brand.com"
                    value={email}
                    onChange={(e) => handleChange('email', e.target.value, setEmail)}
                    onBlur={() => handleBlur('email', email, 'Email')}
                    aria-invalid={emailInvalid ? 'true' : 'false'}
                    aria-describedby={
                      emailInvalid ? `${emailHintId} ${emailErrId}` : emailHintId
                    }
                    className={`${styles.underlineInput} ${
                      emailInvalid ? styles.inputInvalid : ''
                    }`}
                  />
                  <span id={emailHintId} className={styles.hint}>
                    Balasan maksimal 24 jam ke email ini.
                  </span>
                  {emailInvalid && (
                    <div id={emailErrId} className={styles.errorMsg}>
                      <span role="img" aria-label="Error" className={styles.errorIcon}>
                        !
                      </span>
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className={styles.fieldRowTwo}>
                <div className={styles.fieldGroup}>
                  <label htmlFor={phoneId} className={styles.label}>
                    Nomor WhatsApp <span className={styles.optionalTag}>(Opsional)</span>
                  </label>
                  <input
                    id={phoneId}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    placeholder="+62 812-3456-7890"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-describedby={phoneHintId}
                    className={styles.underlineInput}
                  />
                  <span id={phoneHintId} className={styles.hint}>
                    Untuk respon kilat via WA.
                  </span>
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor={companyId} className={styles.label}>
                    Brand / Instansi <span className={styles.optionalTag}>(Opsional)</span>
                  </label>
                  <input
                    id={companyId}
                    name="company"
                    type="text"
                    maxLength={120}
                    autoComplete="organization"
                    enterKeyHint="done"
                    placeholder="Nama brand kamu"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className={styles.underlineInput}
                  />
                </div>
              </div>

              {serverError && (
                <div className={styles.serverError} role="alert">
                  <span role="img" aria-label="Error" className={styles.errorIcon}>
                    !
                  </span>
                  <span>{serverError}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Clean Flow Footer */}
        <div className={styles.flowFooter}>
          {stage > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              enterKeyHint="previous"
              className={styles.backBtn}
            >
              <svg
                className={styles.btnIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              <span>Kembali</span>
            </button>
          ) : (
            <span aria-hidden="true" />
          )}

          {stage < STAGES.length ? (
            <button
              type="button"
              onClick={handleNext}
              enterKeyHint="next"
              className={styles.submitBtn}
              id={`contact-next-stage-${stage}`}
            >
              <span>Lanjut</span>
              <svg
                className={styles.btnIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              enterKeyHint="send"
              className={styles.submitBtn}
              id="contact-submit-btn"
            >
              <span>{isSubmitting ? 'Mengirim Brief...' : 'Kirim Brief ke PlayOn'}</span>
              {!isSubmitting && (
                <svg
                  className={styles.btnIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
