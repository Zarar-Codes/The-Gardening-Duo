import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Mail, Phone, Trash2, Upload } from 'lucide-react';

export type ServiceOption =
  | 'Garden design'
  | 'Garden clearance'
  | 'Lawn care'
  | 'Garden maintenance'
  | 'Pruning and weeding'
  | 'Other gardening requirements';

export const SERVICE_OPTIONS: ServiceOption[] = [
  'Garden design',
  'Garden clearance',
  'Lawn care',
  'Garden maintenance',
  'Pruning and weeding',
  'Other gardening requirements',
];

interface EnquiryFormProps {
  preselectedService?: ServiceOption | '';
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  service: ServiceOption | '';
  description: string;
  consent: boolean;
  websiteTrap: string; // Honeypot spam protection
}

interface PhotoAttachment {
  id: string;
  name: string;
  sizeLabel: string;
  previewUrl: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  service: '',
  description: '',
  consent: false,
  websiteTrap: '',
};

const MAX_PHOTOS = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ preselectedService = '' }) => {
  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    service: preselectedService,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [photoError, setPhotoError] = useState('');
  const [photos, setPhotos] = useState<PhotoAttachment[]>([]);
  const [preparedEnquiry, setPreparedEnquiry] = useState<{
    mailtoHref: string;
    plainSummary: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const validate = (data: FormValues) => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid UK phone or mobile number.';
    }
    if (!data.location.trim() || data.location.trim().length < 2) {
      next.location = 'Please provide your town, village or postcode (e.g. Worthing, BN13).';
    }
    if (!data.service) {
      next.service = 'Please choose the type of gardening help you need.';
    }
    if (!data.description.trim() || data.description.trim().length < 12) {
      next.description = 'Please share a brief description of your garden or project.';
    }
    if (!data.consent) {
      next.consent = 'Please confirm you are happy for Matt and Simon to contact you about this enquiry.';
    }
    return next;
  };

  const handleFieldChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    if (photos.length + files.length > MAX_PHOTOS) {
      setPhotoError(`You can attach up to ${MAX_PHOTOS} garden photographs.`);
      return;
    }

    const accepted: PhotoAttachment[] = [];
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setPhotoError('Please select image files only (JPG, PNG or WebP).');
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        setPhotoError(`"${file.name}" is larger than 5 MB. Please choose a smaller photograph.`);
        continue;
      }
      accepted.push({
        id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        sizeLabel: `${(file.size / 1024).toFixed(0)} KB`,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (accepted.length) {
      setPhotos((prev) => [...prev, ...accepted]);
    }
    event.target.value = '';
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    // Honeypot spam check: silently ignore automated bot fills
    if (values.websiteTrap.trim().length > 0) {
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const photoNote =
      photos.length > 0
        ? `\nSelected garden photos (${photos.length}): ${photos.map((p) => p.name).join(', ')} (please attach to your email if sending via your email app)`
        : '';

    const summaryLines = [
      `Name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Location / Postcode: ${values.location.trim()}`,
      `Service Required: ${values.service}`,
      '',
      'Garden / Project Details:',
      values.description.trim(),
      photoNote,
    ]
      .filter((line, idx, arr) => !(line === '' && idx === arr.length - 1))
      .join('\n');

    const subject = encodeURIComponent(
      `Garden Enquiry (${values.service}) — ${values.fullName.trim()}`,
    );
    const body = encodeURIComponent(summaryLines);
    const mailtoHref = `mailto:thegardeningduo01@gmail.com?subject=${subject}&body=${body}`;

    setPreparedEnquiry({ mailtoHref, plainSummary: summaryLines });
  };

  const handleCopySummary = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry.plainSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
    setValues(INITIAL_VALUES);
    setErrors({});
    setPhotoError('');
    setPreparedEnquiry(null);
  };

  if (preparedEnquiry) {
    return (
      <div
        className="rounded-xl border border-[#22a6a4]/40 bg-white p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 text-[#147472] shrink-0" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-medium text-[#2c344c]">
              Your garden enquiry is ready to send
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#414e5f]">
              We have validated and formatted your details for Matt and Simon. Because this
              static website preview does not yet have a live form-delivery backend connected,
              nothing has been transmitted automatically—please use the button below to send
              your message directly via your email app, or call Matt or Simon.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-[#cadcd7] bg-[#f7faf9] p-4">
          <p className="text-xs font-medium text-[#147472]">Prepared enquiry summary</p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#2c344c]">
            {preparedEnquiry.plainSummary}
          </pre>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={preparedEnquiry.mailtoHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2c344c] px-5 py-2.5 text-sm font-medium text-[#e4f0ed] transition-colors hover:bg-[#147472] hover:text-white whitespace-nowrap"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Open in Email App</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#cadcd7] bg-white px-4 py-2.5 text-sm font-medium text-[#2c344c] transition-colors hover:bg-[#e4f0ed] whitespace-nowrap"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>{copied ? 'Details Copied' : 'Copy Enquiry Details'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#405f83] underline-offset-4 hover:text-[#147472] hover:underline whitespace-nowrap"
          >
            Edit or Start Another Enquiry
          </button>
        </div>

        <div className="mt-6 border-t border-[#cadcd7] pt-4 text-xs leading-relaxed text-[#414e5f]">
          <p>
            <strong className="font-semibold text-[#2c344c]">Site integration note:</strong>{' '}
            To receive submissions directly from this form without opening an email client,
            connect a form endpoint (such as Formspree, Netlify Forms, or a server-side SMTP
            route via Resend/Nodemailer) targeting{' '}
            <span className="font-mono text-[#2c344c]">thegardeningduo01@gmail.com</span>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#cadcd7] bg-white p-6 sm:p-8"
      aria-label="Garden enquiry form"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4f0ed] pb-4">
        <h3 className="font-display text-2xl font-medium text-[#2c344c]">
          Garden Enquiry Form
        </h3>
        <p className="text-xs text-[#414e5f]">
          Fields marked <span className="font-semibold text-[#147472]">*</span> are required
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-trap">Leave this field blank</label>
        <input
          id="website-trap"
          name="websiteTrap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.websiteTrap}
          onChange={(e) => handleFieldChange('websiteTrap', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-[#2c344c]">
            Full name <span className="text-[#147472]">*</span>
          </label>
          <input
            id="enquiry-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => handleFieldChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-name' : undefined}
            placeholder="Your name"
            className={`mt-1.5 w-full rounded-lg border bg-[#f7faf9] px-3.5 py-2.5 text-sm text-[#090a0a] placeholder:text-[#414e5f]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22a6a4]/35 ${
              errors.fullName ? 'border-[#b91c1c]' : 'border-[#cadcd7] focus:border-[#147472]'
            }`}
          />
          {errors.fullName && (
            <p id="error-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-[#2c344c]">
            Email address <span className="text-[#147472]">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="name@example.co.uk"
            className={`mt-1.5 w-full rounded-lg border bg-[#f7faf9] px-3.5 py-2.5 text-sm text-[#090a0a] placeholder:text-[#414e5f]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22a6a4]/35 ${
              errors.email ? 'border-[#b91c1c]' : 'border-[#cadcd7] focus:border-[#147472]'
            }`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-sm font-medium text-[#2c344c]">
            Phone number <span className="text-[#147472]">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            placeholder="e.g. 07700 900123"
            className={`mt-1.5 w-full rounded-lg border bg-[#f7faf9] px-3.5 py-2.5 text-sm text-[#090a0a] placeholder:text-[#414e5f]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22a6a4]/35 ${
              errors.phone ? 'border-[#b91c1c]' : 'border-[#cadcd7] focus:border-[#147472]'
            }`}
          />
          {errors.phone && (
            <p id="error-phone" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-location" className="block text-sm font-medium text-[#2c344c]">
            Garden location or postcode <span className="text-[#147472]">*</span>
          </label>
          <input
            id="enquiry-location"
            name="location"
            type="text"
            autoComplete="postal-code"
            required
            value={values.location}
            onChange={(e) => handleFieldChange('location', e.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'error-location' : undefined}
            placeholder="e.g. Worthing, BN13"
            className={`mt-1.5 w-full rounded-lg border bg-[#f7faf9] px-3.5 py-2.5 text-sm text-[#090a0a] placeholder:text-[#414e5f]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22a6a4]/35 ${
              errors.location ? 'border-[#b91c1c]' : 'border-[#cadcd7] focus:border-[#147472]'
            }`}
          />
          {errors.location && (
            <p id="error-location" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.location}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="enquiry-service" className="block text-sm font-medium text-[#2c344c]">
          Type of service required <span className="text-[#147472]">*</span>
        </label>
        <select
          id="enquiry-service"
          name="service"
          required
          value={values.service}
          onChange={(e) => handleFieldChange('service', e.target.value as ServiceOption | '')}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? 'error-service' : undefined}
          className={`mt-1.5 w-full rounded-lg border bg-[#f7faf9] px-3.5 py-2.5 text-sm text-[#090a0a] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22a6a4]/35 ${
            errors.service ? 'border-[#b91c1c]' : 'border-[#cadcd7] focus:border-[#147472]'
          }`}
        >
          <option value="">Please select a service...</option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="error-service" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]" role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.service}</span>
          </p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="enquiry-description" className="block text-sm font-medium text-[#2c344c]">
          Brief description of your garden or project <span className="text-[#147472]">*</span>
        </label>
        <textarea
          id="enquiry-description"
          name="description"
          rows={4}
          required
          value={values.description}
          onChange={(e) => handleFieldChange('description', e.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'error-description' : undefined}
          placeholder="Tell Matt and Simon a little about your outdoor space, any overgrown areas, planting ideas, or ongoing maintenance you have in mind."
          className={`mt-1.5 w-full rounded-lg border bg-[#f7faf9] px-3.5 py-2.5 text-sm text-[#090a0a] placeholder:text-[#414e5f]/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22a6a4]/35 ${
            errors.description ? 'border-[#b91c1c]' : 'border-[#cadcd7] focus:border-[#147472]'
          }`}
        />
        {errors.description && (
          <p id="error-description" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]" role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.description}</span>
          </p>
        )}
      </div>

      {/* Optional Photograph Attachment */}
      <div className="mt-5">
        <label htmlFor="enquiry-photos" className="block text-sm font-medium text-[#2c344c]">
          Garden photographs <span className="font-normal text-[#414e5f]">(optional, up to 3 images)</span>
        </label>
        <div className="mt-1.5 flex flex-wrap items-center gap-3">
          <label
            htmlFor="enquiry-photos"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[#405f83]/50 bg-[#f7faf9] px-4 py-2 text-xs font-medium text-[#2c344c] transition-colors hover:border-[#147472] hover:bg-[#e4f0ed]"
          >
            <Upload className="h-4 w-4 text-[#147472]" aria-hidden="true" />
            <span>Choose garden photos</span>
          </label>
          <input
            id="enquiry-photos"
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="sr-only"
          />
          <span className="text-xs text-[#414e5f]">JPG, PNG or WebP up to 5 MB each</span>
        </div>

        {photoError && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]" role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{photoError}</span>
          </p>
        )}

        {photos.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-3">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="flex items-center gap-2.5 rounded-lg border border-[#cadcd7] bg-[#f7faf9] p-1.5 pr-2.5"
              >
                <img
                  src={photo.previewUrl}
                  alt={photo.name}
                  className="h-10 w-10 rounded object-cover"
                />
                <div className="max-w-[140px]">
                  <p className="truncate text-xs font-medium text-[#2c344c]">{photo.name}</p>
                  <p className="text-[11px] text-[#414e5f]">{photo.sizeLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  className="rounded p-1 text-[#414e5f] hover:bg-[#e4f0ed] hover:text-[#b91c1c]"
                  aria-label={`Remove ${photo.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Privacy consent matching The Gardening Duo's published Privacy Policy */}
      <div className="mt-5">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#414e5f]">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => handleFieldChange('consent', e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'error-consent' : undefined}
            className="mt-0.5 h-4 w-4 rounded border-[#cadcd7] accent-[#147472]"
          />
          <span>
            I agree for Matt Stevens and Simon Goodship (The Gardening Duo Ltd) to use my
            contact details solely to respond to this enquiry. Personal data is never shared
            with third parties. <span className="text-[#147472]">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="error-consent" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#b91c1c]" role="alert">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.consent}</span>
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2c344c] px-6 py-2.5 text-sm font-medium text-[#e4f0ed] transition-colors duration-150 hover:bg-[#147472] hover:text-white whitespace-nowrap"
        >
          Send a Garden Enquiry
        </button>

        <a
          href="tel:07725018118"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#2c344c] transition-colors hover:text-[#147472] whitespace-nowrap"
        >
          <Phone className="h-4 w-4 text-[#147472]" aria-hidden="true" />
          <span>Or call Matt or Simon directly</span>
        </a>
      </div>
    </form>
  );
};
