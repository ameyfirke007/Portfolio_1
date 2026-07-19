import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiCheck, FiCopy } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import ContactForm from './ContactForm';
import { showToast } from '../ui/Toast';

export default function ContactSection() {
  const { personalInfo } = portfolioData;
  const [copiedField, setCopiedField] = useState('');

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    showToast.success(`${fieldName} copied to clipboard!`);
    setTimeout(() => setCopiedField(''), 2500);
  };

  const contactDetails = [
    {
      name: 'Email',
      value: personalInfo.email,
      icon: <FiMail className="text-accent-blue" size={18} />,
      action: () => copyToClipboard(personalInfo.email, 'Email')
    },
    {
      name: 'Phone',
      value: personalInfo.phone,
      icon: <FiPhone className="text-accent-purple" size={18} />,
      action: () => copyToClipboard(personalInfo.phone, 'Phone')
    },
    {
      name: 'Location',
      value: personalInfo.location,
      icon: <FiMapPin className="text-accent-cyan" size={18} />,
      action: null
    },
    {
      name: 'Timezone',
      value: personalInfo.timezone,
      icon: <FiClock className="text-accent-success" size={18} />,
      action: null
    }
  ];

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      
      {/* Background ambient light */}
      <div className="absolute top-[40%] left-[10%] w-80 h-80 rounded-full bg-accent-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        
        {/* Title */}
        <SectionTitle
          title="Let's Build Something Together"
          subtitle="Get in Touch"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Left Column: Info list */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <GlassCard hover={false} className="h-full flex flex-col justify-between space-y-6">
              
              <div className="space-y-4 text-left">
                <h3 className="text-xl md:text-2xl font-bold text-text-primary">
                  Contact Information
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Have an internship, project suggestion, open source collaboration, or general inquiry? Feel free to send a message or reach out via direct channels.
                </p>
              </div>

              {/* Items */}
              <div className="space-y-4 select-none">
                {contactDetails.map((detail) => (
                  <div
                    key={detail.name}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-border-subtle bg-surface-secondary/40 text-left text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-surface-elevated border border-border-subtle shrink-0">
                        {detail.icon}
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-text-muted font-mono uppercase block leading-none">{detail.name}</span>
                        <span className="text-text-primary font-semibold text-xs md:text-sm">{detail.value}</span>
                      </div>
                    </div>

                    {detail.action && (
                      <button
                        onClick={detail.action}
                        className="p-2 rounded-lg hover:bg-surface-elevated text-text-secondary hover:text-text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-accent-blue/30 cursor-pointer"
                        aria-label={`Copy ${detail.name}`}
                      >
                        {copiedField === detail.name ? (
                          <FiCheck className="text-accent-success" size={14} />
                        ) : (
                          <FiCopy size={14} />
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Approachable note */}
              <div className="text-left border-t border-border-subtle/50 pt-4 text-xs text-text-muted">
                <p>
                  * Direct messages are usually answered within 24 hours.
                </p>
              </div>

            </GlassCard>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <GlassCard hover={false} className="h-full">
              <ContactForm />
            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
}
