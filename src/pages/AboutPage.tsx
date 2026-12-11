import { useState } from 'react';
import { ChevronDown, Leaf, ShieldCheck, Sunrise } from 'lucide-react';
import {
  FAMILY_MORNING_IMAGE_URL,
  FAQ_ITEMS,
  TEAM_MEMBERS,
  TESTIMONIALS,
} from '../data/mockCatalog';
import { FAQItem } from '../types/florist';
import { LotusSectionDivider } from '../components/IndianMotifs';

export function AboutPage() {
  const [faqTopic, setFaqTopic] = useState<'All' | FAQItem['topic']>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs =
    faqTopic === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.topic === faqTopic);

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* 1. Brand Story Split with Indian Family Verandah Scene */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center p-6 sm:p-8 rounded-2xl bg-rice-paper border border-rice-border space-y-5">
          <p className="text-xs font-medium text-brass-warm">Our Story · Shubhaarambh</p>
          <h1 className="text-4xl sm:text-5xl font-display font-semibold text-plum-ink leading-tight">
            Great beginnings happen when mornings feel unhurried.
          </h1>
          <p className="text-base text-plum-muted leading-relaxed">
            Phlowers (www.phlowers.in) started right in our Indiranagar lane when Meera Nair and
            Lakshmi Amma saw how hard it was for working families, small cafes, and offices to find
            clean, plastic-free morning flowers every day. So we began picking mogra, lotus,
            genda, and purple orchids at 5:00 AM, wrapping them in cool banana leaf and cotton
            muslin, and leaving them gently at your doorstep before breakfast.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-rice-border bg-rice-bran p-2">
            <div className="w-full h-full rounded-xl overflow-hidden border border-brass-warm/25">
              <img
                src={FAMILY_MORNING_IMAGE_URL}
                alt="Indian couple smiling on their wooden verandah at morning as they receive a basket of fresh mogra, purple orchids, and lotus buds"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission, Vision, Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-rice-border">
        <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-2">
          <p className="text-xs font-medium text-plum-deep">Why We Wake Early</p>
          <h2 className="text-2xl font-display font-semibold text-plum-ink">
            Calm Mornings at Home
          </h2>
          <p className="text-sm text-plum-muted leading-relaxed">
            So your morning pooja, coffee table, or office desk greets you with fresh scent without
            a rushed 6 AM scooter trip.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-2">
          <p className="text-xs font-medium text-plum-deep">How We Source</p>
          <h2 className="text-2xl font-display font-semibold text-plum-ink">
            Local Stalls & Growers First
          </h2>
          <p className="text-sm text-plum-muted leading-relaxed">
            Every basket comes from neighborhood flower stalls and nearby family farms—not cold
            warehouses days away.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-rice-paper border border-rice-border space-y-2">
          <p className="text-xs font-medium text-plum-deep">What We Believe</p>
          <h2 className="text-2xl font-display font-semibold text-plum-ink">
            Honest Flowers, Zero Plastic
          </h2>
          <p className="text-sm text-plum-muted leading-relaxed">
            Fair morning prices, natural banana-leaf moisture wraps, and zero synthetic foam or
            polythene bags.
          </p>
        </div>
      </section>

      {/* 3. Promises */}
      <section className="p-8 sm:p-10 rounded-2xl bg-rice-bran border border-rice-border space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-medium text-brass-warm">Our Everyday Promise</p>
          <h2 className="text-3xl font-display font-semibold text-plum-ink">
            Fresh from dawn farms to your verandah
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-rice-paper border border-rice-border flex items-center justify-center text-plum-deep">
              <Sunrise className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-plum-ink">Plucked Before Sunrise</h3>
            <p className="text-sm text-plum-muted leading-relaxed">
              Flowers cut at 5:00 AM reach your gate within three hours, so mogra buds stay tight
              and fragrant all evening.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-rice-paper border border-rice-border flex items-center justify-center text-plum-deep">
              <Leaf className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-plum-ink">Banana Leaf & Cotton Twine</h3>
            <p className="text-sm text-plum-muted leading-relaxed">
              Every bundle rests inside cool damp banana leaf and breathable cotton muslin tied with
              soft cotton twine.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-rice-paper border border-rice-border flex items-center justify-center text-plum-deep">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-plum-ink">No-Questions Replacement</h3>
            <p className="text-sm text-plum-muted leading-relaxed">
              If a basket ever arrives tired or bruised, just message us a photo on WhatsApp and we
              will send a fresh one the very next morning.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Meet the People Behind Phlowers */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-medium text-plum-deep">The People</p>
          <h2 className="text-3xl font-display font-semibold text-plum-ink">
            Who braids and brings your morning flowers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="bg-rice-paper border border-rice-border rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-rice-bran flex items-center justify-center overflow-hidden">
                {member.imageUrl ? (
                  <img
                    src={member.imageUrl}
                    alt={`${member.name} weaving fresh mogra and marigold garlands`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-lavender-tint space-y-2">
                    <div className="w-16 h-16 rounded-full bg-plum-deep text-white font-display text-2xl font-semibold flex items-center justify-center">
                      {member.initials}
                    </div>
                    <span className="text-xs text-plum-muted">{member.role}</span>
                  </div>
                )}
              </div>
              <div className="p-5 space-y-1.5">
                <h3 className="text-xl font-display font-semibold text-plum-ink">{member.name}</h3>
                <p className="text-xs font-medium text-plum-deep">{member.role}</p>
                <p className="text-sm text-plum-muted leading-relaxed pt-1">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <LotusSectionDivider label="Words From Our Neighbors" />

      {/* 5. Testimonials */}
      <section className="space-y-6 pt-2">
        <div className="space-y-1">
          <p className="text-xs font-medium text-plum-deep">Neighborhood Voices</p>
          <h2 className="text-3xl font-display font-semibold text-plum-ink">
            Homes, offices, and cafes that wake up with us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="p-6 rounded-2xl bg-rice-paper border border-rice-border flex flex-col justify-between space-y-4"
            >
              <p className="text-sm text-plum-ink leading-relaxed">“{t.quote}”</p>
              <footer className="pt-3 border-t border-rice-border text-xs text-plum-muted space-y-0.5">
                <p className="font-semibold text-plum-ink">{t.author}</p>
                <p>
                  {t.role} · {t.companyOrCity}
                </p>
                <p className="text-plum-deep">{t.scheduleSummary}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 6. Delivery, Refunds & Payment FAQ */}
      <section id="faq-section" className="space-y-6 pt-6 border-t border-rice-border">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-plum-deep">Helpful Answers</p>
            <h2 className="text-3xl font-display font-semibold text-plum-ink">
              Delivery, Refunds & Payment FAQ
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-rice-bran rounded-xl border border-rice-border">
            {(['All', 'Delivery', 'Refunds', 'Payment'] as const).map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setFaqTopic(topic)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  faqTopic === topic
                    ? 'bg-rice-paper text-plum-deep font-semibold shadow-xs'
                    : 'text-plum-muted hover:text-plum-ink'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {visibleFaqs.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-rice-paper border border-rice-border overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-rice-canvas transition-colors"
                >
                  <div className="space-y-0.5">
                    <span className="text-xs font-medium text-plum-deep">{item.topic}</span>
                    <h3 className="text-base font-semibold text-plum-ink">{item.question}</h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-plum-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-plum-deep' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-plum-muted leading-relaxed border-t border-rice-border/60">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
