import React, { useState } from 'react';
import { submitContactForm } from '../../services/api';
import { HiPaperAirplane, HiCheckCircle, HiExclamationCircle, HiRefresh } from 'react-icons/hi';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    projectType: 'Full Stack Application',
    budgetRange: '$1,000 - $3,000',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const projectTypes = [
    'Full Stack Application',
    'Frontend Development',
    'Backend Development',
    'Admin Dashboard',
    'Database Integration',
    'Existing System Enhancement',
    'Other'
  ];

  const budgetRanges = [
    '< $1,000',
    '$1,000 - $3,000',
    '$3,000 - $5,000',
    '$5,000+',
    'Flexible / Hourly'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) errors.subject = 'Please enter a subject.';
    if (!formData.message.trim()) {
      errors.message = 'Please enter a message.';
    } else if (formData.message.length < 10) {
      errors.message = 'Message must be at least 10 characters long.';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);
    try {
      const response = await submitContactForm(formData);
      if (response && response.success) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          projectType: 'Full Stack Application',
          budgetRange: '$1,000 - $3,000',
          message: ''
        });
        setFieldErrors({});
      }
    } catch (err) {
      setError(err.message || 'Failed to submit contact enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 sm:p-10 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-xl">
      <h3 className="font-display font-bold text-2xl text-light-text dark:text-dark-text mb-2">
        Send Me a Direct Message
      </h3>
      <p className="text-sm text-light-muted dark:text-dark-muted mb-8">
        Fill out the form below to discuss project requirements, consulting, or general enquiries.
      </p>

      {success && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center gap-3">
          <HiCheckCircle className="w-6 h-6 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-sm">Message Sent Successfully!</h4>
            <p className="text-xs mt-0.5">Thank you for reaching out. Your message has been stored and I will get back to you shortly.</p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-500 flex items-center gap-3">
          <HiExclamationCircle className="w-6 h-6 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-sm">Submission Error</h4>
            <p className="text-xs mt-0.5">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className={`w-full px-4 py-3 rounded-xl border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none transition-colors ${
                fieldErrors.name
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-light-border dark:border-dark-border focus:border-accent-primary'
              }`}
            />
            {fieldErrors.name && <p className="text-xs text-red-500 mt-1">{fieldErrors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text mb-2">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={`w-full px-4 py-3 rounded-xl border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none transition-colors ${
                fieldErrors.email
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-light-border dark:border-dark-border focus:border-accent-primary'
              }`}
            />
            {fieldErrors.email && <p className="text-xs text-red-500 mt-1">{fieldErrors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text mb-2">
              Phone Number (Optional)
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              className="w-full px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text mb-2">
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Project Inquiry / Job Opportunity"
              className={`w-full px-4 py-3 rounded-xl border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none transition-colors ${
                fieldErrors.subject
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-light-border dark:border-dark-border focus:border-accent-primary'
              }`}
            />
            {fieldErrors.subject && <p className="text-xs text-red-500 mt-1">{fieldErrors.subject}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Project Type */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text mb-2">
              Project Type
            </label>
            <select
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none focus:border-accent-primary transition-colors"
            >
              {projectTypes.map((pt) => (
                <option key={pt} value={pt}>
                  {pt}
                </option>
              ))}
            </select>
          </div>

          {/* Budget Range */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text mb-2">
              Estimated Budget
            </label>
            <select
              name="budgetRange"
              value={formData.budgetRange}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none focus:border-accent-primary transition-colors"
            >
              {budgetRanges.map((br) => (
                <option key={br} value={br}>
                  {br}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-light-text dark:text-dark-text">
              Message *
            </label>
            <span className="text-xs text-light-muted dark:text-dark-muted">
              {formData.message.length} / 3000
            </span>
          </div>
          <textarea
            name="message"
            rows={5}
            maxLength={3000}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about your project goals, timelines, or specific feature requests..."
            className={`w-full px-4 py-3 rounded-xl border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text text-sm focus:outline-none transition-colors ${
              fieldErrors.message
                ? 'border-red-500 focus:border-red-500'
                : 'border-light-border dark:border-dark-border focus:border-accent-primary'
            }`}
          />
          {fieldErrors.message && <p className="text-xs text-red-500 mt-1">{fieldErrors.message}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl bg-accent-primary text-white font-bold text-base hover:bg-accent-primary/90 transition-all shadow-glow-blue disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-98"
        >
          {loading ? (
            <>
              <HiRefresh className="w-5 h-5 animate-spin" />
              Submitting Message...
            </>
          ) : (
            <>
              <HiPaperAirplane className="w-5 h-5 transform rotate-45" />
              Send Enquiry Message
            </>
          )}
        </button>
      </form>
    </div>
  );
};
