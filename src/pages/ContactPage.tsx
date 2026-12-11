import { useState } from 'react';
import { CheckCircle2, Clock, MapPin, MessageCircle, PhoneCall, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: typeof errors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please include a short note (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    showToast('Message sent to our morning floral concierge');
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-1.5 max-w-2xl">
        <p className="text-xs font-medium text-brass-warm">Talk With Us</p>
        <h1 className="text-3xl sm:text-5xl font-display font-semibold text-plum-ink">
          Write or Call Our Morning Desk
        </h1>
        <p className="text-sm sm:text-base text-plum-muted">
          Planning flowers for a housewarming, temple celebration, office reception, or a monthly
          home schedule? Drop us a note or message us directly on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-rice-paper border border-rice-border">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-lavender-tint text-plum-deep flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h2 className="text-3xl font-display font-semibold text-plum-ink">
                  Thank you, {name.trim()}
                </h2>
                <p className="text-sm text-plum-muted leading-relaxed">
                  We received your note and will reply to <span className="font-medium text-plum-ink">{email}</span>{' '}
                  before tomorrow’s morning dispatch window.
                </p>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 rounded-xl border border-rice-border bg-rice-canvas text-sm font-medium text-plum-ink hover:border-plum-deep transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="text-2xl font-display font-semibold text-plum-ink">
                Send Us a Note
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-plum-muted mb-1">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Menon"
                    className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl text-plum-ink"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-plum-muted mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98450 24109"
                    className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl text-plum-ink"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-plum-muted mb-1">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@domain.in"
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl text-plum-ink"
                />
                {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-plum-muted mb-1">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your preferred floral varieties, dates, or delivery instructions..."
                  className="w-full px-3.5 py-2.5 text-sm bg-rice-canvas border border-rice-border rounded-xl text-plum-ink"
                />
                {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors whitespace-nowrap"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Direct WhatsApp, Call & Studio Hours */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-4">
            <h2 className="text-2xl font-display font-semibold text-plum-ink">
              Direct Studio Channels
            </h2>
            <p className="text-sm text-plum-muted leading-relaxed">
              Need an immediate gate-code update or same-week morning adjustment? Message or call
              our dispatch desk directly.
            </p>

            <div className="space-y-3 pt-1">
              <a
                href="https://wa.me/919845024109?text=Hello%20Phlowers%2C%20I%20have%20a%20question%20about%20my%20morning%20flower%20schedule."
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-plum-deep text-white text-sm font-semibold hover:bg-plum-hover transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat via WhatsApp</span>
                </span>
                <span className="text-xs text-lavender-tint">Fastest reply</span>
              </a>

              <a
                href="tel:+919845024109"
                className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl border border-rice-border bg-rice-canvas text-plum-ink text-sm font-semibold hover:border-plum-deep hover:text-plum-deep transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-plum-deep" aria-hidden="true" />
                  <span>Call +91 98450 24109</span>
                </span>
                <span className="text-xs text-plum-muted">Dawn desk</span>
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-rice-bran border border-rice-border space-y-3 text-sm text-plum-muted">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-plum-deep mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold text-plum-ink">Studio Dispatch Hours</p>
                <p>Daily · 5:30 AM – 4:00 PM IST</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-plum-deep mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold text-plum-ink">Founding Flagship · www.phlowers.in</p>
                <p>418, 100 Feet Road, Indiranagar, Bengaluru 560038</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
