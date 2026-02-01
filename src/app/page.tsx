import Link from 'next/link';
import { Calendar, Heart, Briefcase, ArrowRight, Star } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ServiceCard } from '@/components/home/ServiceCard';
import { PortfolioPreview } from '@/components/home/PortfolioPreview';
import { TestimonialsSlider } from '@/components/home/TestimonialsSlider';
import { PricingPreview } from '@/components/home/PricingPreview';

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/90 via-cream/70 to-cream" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <p className="font-display text-gold text-lg md:text-xl tracking-wide uppercase mb-4">
            Wedding & Corporate Event Planning
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-navy leading-tight">
            Create Unforgettable
            <br />
            <span className="text-charcoal/90">Moments Together</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-stone max-w-2xl mx-auto">
            From intimate weddings to high-impact corporate events, we handle every detail so you can focus on what matters.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/book" variant="primary" size="lg">
              Book a Free Consultation
            </Button>
            <Button href="/#portfolio" variant="outline" size="lg">
              View Our Work
            </Button>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-stone">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" /> Online scheduling
            </span>
            <span className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-gold" /> Weddings & more
            </span>
            <span className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-gold" /> Corporate events
            </span>
          </div>
        </div>
      </section>

      {/* Services */}
      <Section
        id="services"
        title="What We Offer"
        subtitle="Full-service event planning for couples and organizations. Custom packages to match your vision and budget."
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard
            icon={<Heart className="w-8 h-8" />}
            title="Wedding Planning"
            description="From venue selection to day-of coordination, we ensure your wedding runs flawlessly. Full planning, partial planning, and month-of coordination."
            href="/#pricing"
          />
          <ServiceCard
            icon={<Briefcase className="w-8 h-8" />}
            title="Corporate Events"
            description="Conferences, galas, product launches, and team retreats. We manage logistics, vendors, and timelines so your event delivers impact."
            href="/#pricing"
          />
          <ServiceCard
            icon={<Calendar className="w-8 h-8" />}
            title="Consultations & Coordination"
            description="Need guidance without full planning? Book a strategy session or hire us for month-of coordination and execution."
            href="/book"
          />
        </div>
      </Section>

      {/* Portfolio */}
      <section id="portfolio" className="py-16 md:py-24 bg-sand/30">
        <PortfolioPreview />
      </section>

      {/* Pricing preview */}
      <Section id="pricing" title="Packages & Pricing" subtitle="Transparent pricing with options to customize. Start with a consultation to find the right fit.">
        <PricingPreview />
        <div className="text-center mt-12">
          <Button href="/book" variant="secondary" size="lg">
            Book a Consultation to Customize
          </Button>
        </div>
      </Section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 md:py-24 bg-navy text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-cream">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-cream/80">Real stories from couples and companies we’ve worked with.</p>
          </div>
          <TestimonialsSlider />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-navy">
            Ready to Plan Your Event?
          </h2>
          <p className="mt-4 text-stone text-lg">
            Book a free 30-minute consultation. We’ll discuss your vision, timeline, and how we can help.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/book" variant="primary" size="lg">
              Book Consultation
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-stone">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span>Rated 4.9/5 from 200+ reviews</span>
          </div>
        </div>
      </section>
    </>
  );
}
