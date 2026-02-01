'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah & Michael',
    role: 'Wedding',
    text: 'Lumière made our wedding day absolutely perfect. Every detail was handled with care, and we could truly enjoy the moment. Highly recommend!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Jennifer Chen',
    role: 'Corporate Events Director',
    text: 'We’ve hired them for three annual conferences. Professional, responsive, and they always deliver beyond expectations. Our go-to event partner.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily & James',
    role: 'Wedding',
    text: 'The client portal made everything so easy—timeline, documents, messages all in one place. Felt like we had a dedicated team in our corner.',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Morrison',
    role: 'CEO, TechStart Inc',
    text: 'Our product launch was flawless. From vendor coordination to day-of execution, Lumière Events exceeded our expectations. Worth every penny.',
    rating: 5,
  },
];

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="bg-cream/10 rounded-2xl p-8 md:p-12 text-center">
        <Quote className="w-10 h-10 text-gold mx-auto mb-4 opacity-80" />
        <p className="text-lg md:text-xl text-cream/95 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
        <div className="mt-6 flex justify-center gap-1">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="w-5 h-5 text-gold fill-gold" />
          ))}
        </div>
        <p className="mt-4 font-display font-semibold text-cream">{t.name}</p>
        <p className="text-sm text-cream/70">{t.role}</p>
      </div>
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          type="button"
          aria-label="Previous testimonial"
          className="p-2 rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
          onClick={() => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === index ? 'bg-gold' : 'bg-cream/40'}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next testimonial"
          className="p-2 rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
          onClick={() => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
