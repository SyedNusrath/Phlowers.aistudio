import { useState } from 'react';
import { Flower2, Globe, Instagram, Mail, Phone, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { navigate, petalsEnabled, setPetalsEnabled, user } = useStore();
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="relative z-10 border-t border-rice-border bg-rice-bran text-plum-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="text-2xl font-display font-semibold text-plum-ink hover:text-plum-deep transition-colors"
            >
              Phlowers
            </button>
            <p className="text-sm text-plum-muted leading-relaxed">
              Shubhaarambh — Great beginnings often lead to excellent outcomes. Fresh morning
              flowers delivered daily across your calendar.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.phlowers.in"
                target="_blank"
                rel="noreferrer"
                aria-label="Phlowers website"
                className="w-9 h-9 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-muted hover:text-plum-deep hover:border-lavender-soft transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Phlowers on Instagram"
                className="w-9 h-9 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-muted hover:text-plum-deep hover:border-lavender-soft transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => navigate('contact')}
                aria-label="Contact Phlowers studio"
                className="w-9 h-9 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-muted hover:text-plum-deep hover:border-lavender-soft transition-colors"
              >
                <Mail className="w-4 h-4" />
              </button>
              <a
                href="tel:+919845024109"
                aria-label="Call Phlowers morning concierge"
                className="w-9 h-9 rounded-lg border border-rice-border bg-rice-paper flex items-center justify-center text-plum-muted hover:text-plum-deep hover:border-lavender-soft transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Storefront Links */}
          <div>
            <h3 className="text-sm font-sans font-semibold text-plum-ink mb-3">Storefront</h3>
            <ul className="space-y-2 text-sm text-plum-muted">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('products')}
                  className="hover:text-plum-deep transition-colors"
                >
                  Flowers & Bouquets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('partners')}
                  className="hover:text-plum-deep transition-colors"
                >
                  Partner Flower Studios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="hover:text-plum-deep transition-colors"
                >
                  Our Story & Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-plum-deep transition-colors"
                >
                  Contact Concierge
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-sans font-semibold text-plum-ink mb-3">Customer Care</h3>
            <ul className="space-y-2 text-sm text-plum-muted">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('account')}
                  className="hover:text-plum-deep transition-colors"
                >
                  {user ? `Profile (${user.name.split(' ')[0]}) & Orders` : 'Sign In & Order History'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about', 'faq-section')}
                  className="hover:text-plum-deep transition-colors"
                >
                  Delivery, Refund & Payment FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacy')}
                  className="hover:text-plum-deep transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc('terms')}
                  className="hover:text-plum-deep transition-colors"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          {/* Studio Dispatch & Petal Preference */}
          <div className="space-y-3">
            <h3 className="text-sm font-sans font-semibold text-plum-ink">Morning Dispatch</h3>
            <p className="text-sm text-plum-muted">
              Bengaluru & Metro Routes · www.phlowers.in<br />
              Daily Windows: 6:30 AM – 10:00 AM
            </p>
            <button
              type="button"
              onClick={() => setPetalsEnabled(!petalsEnabled)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-rice-border bg-rice-paper text-xs font-medium text-plum-ink hover:border-lavender-soft transition-colors whitespace-nowrap"
            >
              <Flower2 className="w-3.5 h-3.5 text-plum-deep" aria-hidden="true" />
              <span>{petalsEnabled ? 'Background Petals: Gentle' : 'Background Petals: Paused'}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-rice-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-plum-muted">
          <p>© {new Date().getFullYear()} Phlowers (www.phlowers.in). All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-lavender-soft" aria-hidden="true" />
            <span>Cool banana-leaf hydration · Zero floral foam</span>
          </p>
        </div>
      </div>

      {/* Privacy / Terms Modal */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum-ink/45 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-rice-paper border border-rice-border rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-rice-border pb-3">
              <h3 className="text-2xl font-display font-semibold text-plum-ink">
                {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Morning Delivery'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-plum-muted hover:bg-rice-bran"
                aria-label="Close legal notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm text-plum-muted leading-relaxed space-y-3">
              {legalDoc === 'privacy' ? (
                <>
                  <p>
                    Phlowers stores your scheduled delivery calendar, favorite bouquets, and
                    delivery instructions locally in your browser so you can manage monthly plans
                    without friction.
                  </p>
                  <p>
                    Contact details shared via our inquiry or partner forms are used exclusively to
                    coordinate morning courier drops and studio support.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Morning deliveries must be scheduled at least 12 hours prior to dispatch (cutoff
                    at midnight for the following morning). Individual scheduled dates may be
                    rescheduled or credited up to 24 hours before delivery.
                  </p>
                  <p>
                    Multi-day monthly discounts (10% at 10+ mornings, 18% at 20+ mornings) apply
                    automatically at checkout across combined stems and bouquets.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
