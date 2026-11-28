import { useState } from 'react';
import { PROFILE_DATA } from '../../data';
import {
  MailIcon,
  MapPinIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
} from '../Icons/Icons';
import './Contact.css';

const INQUIRY_OPTIONS = [
  'Job Opportunity',
  'Freelance Project',
  'Academic Collaboration',
  'General Question',
];

const CONTACT_METHOD_OPTIONS = ['Email', 'LinkedIn', 'Phone'];

const INITIAL_FORM_VALUES = {
  fullName: '',
  email: '',
  inquiryType: '',
  preferredContact: 'Email',
  subject: '',
  message: '',
  consentAccepted: false,
};

const MAX_MESSAGE_LENGTH = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates all contact form fields including text, email, dropdown,
 * radio selection, textarea, and consent checkbox.
 */
function validateContactForm(values) {
  const errors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.inquiryType) {
    errors.inquiryType = 'Please select an inquiry type.';
  }

  if (!values.preferredContact) {
    errors.preferredContact = 'Please choose a preferred contact method.';
  }

  if (!trimmedSubject) {
    errors.subject = 'Please enter a subject for your message.';
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  if (!values.consentAccepted) {
    errors.consentAccepted = 'Please confirm consent before submitting.';
  }

  return errors;
}

/**
 * Contact page with direct contact information and an accessible,
 * client-validated inquiry form (text, email, dropdown, radio, checkbox, textarea).
 */
export function Contact() {
  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES);
  const [touchedFields, setTouchedFields] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const validationErrors = validateContactForm(formValues);
  const isFormValid = Object.keys(validationErrors).length === 0;

  const handleFieldChange = (event) => {
    const { name, type, value, checked } = event.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFieldBlur = (event) => {
    const { name } = event.target;
    setTouchedFields((prev) => ({ ...prev, [name]: true }));
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();

    setTouchedFields({
      fullName: true,
      email: true,
      inquiryType: true,
      preferredContact: true,
      subject: true,
      message: true,
      consentAccepted: true,
    });

    if (!isFormValid) {
      return;
    }

    setIsSubmitting(true);

    window.setTimeout(() => {
      setSubmittedRecord({
        fullName: formValues.fullName.trim(),
        email: formValues.email.trim(),
        inquiryType: formValues.inquiryType,
        preferredContact: formValues.preferredContact,
        subject: formValues.subject.trim(),
      });
      setFormValues(INITIAL_FORM_VALUES);
      setTouchedFields({});
      setIsSubmitting(false);
    }, 350);
  };

  const handleResetSubmission = () => {
    setSubmittedRecord(null);
  };

  const getFieldError = (fieldName) =>
    touchedFields[fieldName] ? validationErrors[fieldName] : undefined;

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <header className="section__header">
          <span className="section__eyebrow">03 / Contact</span>
          <h2 className="section__title">Get in Touch</h2>
          <p className="section__subtitle">
            Have a project in mind, a role to discuss, or a technical question?
            Fill out the form below and I will get back to you promptly.
          </p>
        </header>

        <div className="contact__layout">
          <aside className="contact__info" aria-label="Direct contact details">
            <div className="contact__info-card">
              <h3 className="contact__info-title">Direct Channels</h3>
              <p className="contact__info-copy">
                Prefer reaching out directly? Use any of the channels below to
                connect.
              </p>

              <ul className="contact__info-list">
                <li className="contact__info-item">
                  <span className="contact__info-icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <div>
                    <span className="contact__info-label">Email</span>
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      className="contact__info-value"
                    >
                      {PROFILE_DATA.email}
                    </a>
                  </div>
                </li>

                <li className="contact__info-item">
                  <span className="contact__info-icon" aria-hidden="true">
                    <MapPinIcon />
                  </span>
                  <div>
                    <span className="contact__info-label">Location</span>
                    <span className="contact__info-value">
                      {PROFILE_DATA.location}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="contact__socials">
                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social-link"
                >
                  <span>GitHub</span>
                  <ExternalLinkIcon size={14} />
                </a>
                <a
                  href={PROFILE_DATA.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social-link"
                >
                  <span>LinkedIn</span>
                  <ExternalLinkIcon size={14} />
                </a>
              </div>
            </div>
          </aside>

          <div className="contact__form-wrapper">
            {submittedRecord ? (
              <div
                className="contact__success"
                role="status"
                aria-live="polite"
              >
                <div className="contact__success-icon">
                  <CheckCircleIcon size={28} />
                </div>
                <h3 className="contact__success-title">
                  Message Sent Successfully
                </h3>
                <p className="contact__success-text">
                  Thank you, <strong>{submittedRecord.fullName}</strong>. Your{' '}
                  <strong>{submittedRecord.inquiryType}</strong> inquiry
                  regarding &ldquo;{submittedRecord.subject}&rdquo; has been
                  recorded. I will reply via{' '}
                  <strong>{submittedRecord.preferredContact}</strong> (
                  <strong>{submittedRecord.email}</strong>).
                </p>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleResetSubmission}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={handleFormSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="contact-form__row">
                  <div className="form-field">
                    <label htmlFor="contact-fullName" className="form-field__label">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Doe"
                      value={formValues.fullName}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={Boolean(getFieldError('fullName'))}
                      aria-describedby={
                        getFieldError('fullName')
                          ? 'contact-fullName-error'
                          : undefined
                      }
                      className={`form-field__input ${
                        getFieldError('fullName')
                          ? 'form-field__input--error'
                          : ''
                      }`}
                      required
                    />
                    {getFieldError('fullName') && (
                      <p
                        id="contact-fullName-error"
                        className="form-field__error"
                        role="alert"
                      >
                        {getFieldError('fullName')}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-field__label">
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jane.doe@example.com"
                      value={formValues.email}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={Boolean(getFieldError('email'))}
                      aria-describedby={
                        getFieldError('email')
                          ? 'contact-email-error'
                          : undefined
                      }
                      className={`form-field__input ${
                        getFieldError('email') ? 'form-field__input--error' : ''
                      }`}
                      required
                    />
                    {getFieldError('email') && (
                      <p
                        id="contact-email-error"
                        className="form-field__error"
                        role="alert"
                      >
                        {getFieldError('email')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="form-field">
                    <label
                      htmlFor="contact-inquiryType"
                      className="form-field__label"
                    >
                      Inquiry Type <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-inquiryType"
                      name="inquiryType"
                      value={formValues.inquiryType}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={Boolean(getFieldError('inquiryType'))}
                      aria-describedby={
                        getFieldError('inquiryType')
                          ? 'contact-inquiryType-error'
                          : undefined
                      }
                      className={`form-field__input form-field__select ${
                        getFieldError('inquiryType')
                          ? 'form-field__input--error'
                          : ''
                      }`}
                      required
                    >
                      <option value="">Select an inquiry type</option>
                      {INQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {getFieldError('inquiryType') && (
                      <p
                        id="contact-inquiryType-error"
                        className="form-field__error"
                        role="alert"
                      >
                        {getFieldError('inquiryType')}
                      </p>
                    )}
                  </div>

                  <fieldset className="form-field form-field--fieldset">
                    <legend className="form-field__label">
                      Preferred Reply Method <span aria-hidden="true">*</span>
                    </legend>
                    <div className="form-radio-group">
                      {CONTACT_METHOD_OPTIONS.map((method) => (
                        <label key={method} className="form-choice">
                          <input
                            type="radio"
                            name="preferredContact"
                            value={method}
                            checked={formValues.preferredContact === method}
                            onChange={handleFieldChange}
                            className="form-choice__input"
                          />
                          <span>{method}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-field__label">
                    Subject <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Software Engineering Opportunity / Project Collaboration"
                    value={formValues.subject}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(getFieldError('subject'))}
                    aria-describedby={
                      getFieldError('subject')
                        ? 'contact-subject-error'
                        : undefined
                    }
                    className={`form-field__input ${
                      getFieldError('subject') ? 'form-field__input--error' : ''
                    }`}
                    required
                  />
                  {getFieldError('subject') && (
                    <p
                      id="contact-subject-error"
                      className="form-field__error"
                      role="alert"
                    >
                      {getFieldError('subject')}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <div className="form-field__label-row">
                    <label htmlFor="contact-message" className="form-field__label">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <span className="form-field__counter">
                      {formValues.message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={MAX_MESSAGE_LENGTH}
                    placeholder="Tell me about your project, timeline, or role..."
                    value={formValues.message}
                    onChange={handleFieldChange}
                    onBlur={handleFieldBlur}
                    aria-invalid={Boolean(getFieldError('message'))}
                    aria-describedby={
                      getFieldError('message')
                        ? 'contact-message-error'
                        : undefined
                    }
                    className={`form-field__input form-field__textarea ${
                      getFieldError('message') ? 'form-field__input--error' : ''
                    }`}
                    required
                  />
                  {getFieldError('message') && (
                    <p
                      id="contact-message-error"
                      className="form-field__error"
                      role="alert"
                    >
                      {getFieldError('message')}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label className="form-choice form-choice--checkbox">
                    <input
                      type="checkbox"
                      name="consentAccepted"
                      checked={formValues.consentAccepted}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      aria-invalid={Boolean(getFieldError('consentAccepted'))}
                      aria-describedby={
                        getFieldError('consentAccepted')
                          ? 'contact-consent-error'
                          : undefined
                      }
                      className="form-choice__input"
                    />
                    <span>
                      I confirm the details above are accurate and consent to
                      being contacted regarding this inquiry.{' '}
                      <span aria-hidden="true">*</span>
                    </span>
                  </label>
                  {getFieldError('consentAccepted') && (
                    <p
                      id="contact-consent-error"
                      className="form-field__error"
                      role="alert"
                    >
                      {getFieldError('consentAccepted')}
                    </p>
                  )}
                </div>

                <div className="contact-form__actions">
                  <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
