import React, { useState } from 'react';
import Button from '../ui/Button';
import { showToast } from '../ui/Toast';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
    honeypot: '' // Spam-prevention placeholder field
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error inline as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check honeypot for spam detection
    if (formData.honeypot) {
      showToast.error('Spam detected! Message blocked.');
      return;
    }

    if (!validate()) {
      showToast.error('Please fix the errors in the form.');
      return;
    }

    setLoading(true);

    // Simulate endpoint submission
    setTimeout(() => {
      setLoading(false);
      showToast.success('Thank you! Message submitted successfully.');
      
      // Fallback fallback: print mailto trigger in console or redirect
      console.log('Submitted contact details:', formData);
      
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: '',
        honeypot: ''
      });
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left" noValidate>
      
      {/* Honeypot field (hidden from users, helps block bots) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="honeypot">Leave this blank</label>
        <input
          type="text"
          id="honeypot"
          name="honeypot"
          value={formData.honeypot}
          onChange={handleInputChange}
          tabIndex="-1"
          autoComplete="off"
        />
      </div>

      {/* Name and Email side-by-side on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-xs md:text-sm font-semibold text-text-primary flex items-center gap-1">
            Name <span className="text-accent-error">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Amey Firke"
            className={`w-full px-4 py-3 rounded-xl border bg-surface-elevated/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50 text-text-primary transition-all ${
              errors.name ? 'border-accent-error' : 'border-border-subtle hover:border-text-muted/30'
            }`}
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-[11px] text-accent-error font-mono">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs md:text-sm font-semibold text-text-primary flex items-center gap-1">
            Email <span className="text-accent-error">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="you@example.com"
            className={`w-full px-4 py-3 rounded-xl border bg-surface-elevated/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50 text-text-primary transition-all ${
              errors.email ? 'border-accent-error' : 'border-border-subtle hover:border-text-muted/30'
            }`}
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-[11px] text-accent-error font-mono">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Company/Organization */}
      <div className="space-y-1.5">
        <label htmlFor="company" className="text-xs md:text-sm font-semibold text-text-primary">
          Company or Organization <span className="text-text-muted font-normal">(Optional)</span>
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleInputChange}
          placeholder="Organization name"
          className="w-full px-4 py-3 rounded-xl border border-border-subtle bg-surface-elevated/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50 text-text-primary hover:border-text-muted/30 transition-all"
        />
      </div>

      {/* Subject */}
      <div className="space-y-1.5">
        <label htmlFor="subject" className="text-xs md:text-sm font-semibold text-text-primary flex items-center gap-1">
          Subject <span className="text-accent-error">*</span>
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleInputChange}
          placeholder="Collaboration opportunity / Project inquiry"
          className={`w-full px-4 py-3 rounded-xl border bg-surface-elevated/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50 text-text-primary transition-all ${
            errors.subject ? 'border-accent-error' : 'border-border-subtle hover:border-text-muted/30'
          }`}
          required
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
        />
        {errors.subject && (
          <p id="subject-error" className="text-[11px] text-accent-error font-mono">
            {errors.subject}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="text-xs md:text-sm font-semibold text-text-primary flex items-center gap-1">
          Message <span className="text-accent-error">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleInputChange}
          placeholder="Hi Amey, I wanted to discuss an opportunity..."
          className={`w-full px-4 py-3 rounded-xl border bg-surface-elevated/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50 text-text-primary transition-all resize-none ${
            errors.message ? 'border-accent-error' : 'border-border-subtle hover:border-text-muted/30'
          }`}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-[11px] text-accent-error font-mono">
            {errors.message}
          </p>
        )}
      </div>

      {/* Action button */}
      <Button
        variant="primary"
        loading={loading}
        className="w-full select-none"
      >
        Send Message
      </Button>

    </form>
  );
}
