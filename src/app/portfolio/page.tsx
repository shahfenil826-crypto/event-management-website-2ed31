import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Past weddings and corporate events we’ve planned. Browse our gallery.',
};

const items = [
  { id: '1', title: 'Garden Estate Wedding', category: 'Wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', desc: 'Elegant outdoor ceremony and reception for 120 guests.' },
  { id: '2', title: 'Tech Summit 2024', category: 'Corporate', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80', desc: 'Annual tech conference, 400+ attendees.' },
  { id: '3', title: 'Lakeside Celebration', category: 'Wedding', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80', desc: 'Intimate lakeside wedding with tented reception.' },
  { id: '4', title: 'Annual Gala Dinner', category: 'Corporate', image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80', desc: 'Black-tie gala for 250 guests.' },
  { id: '5', title: 'Vineyard Wedding', category: 'Wedding', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80', desc: 'Sunset ceremony at a boutique vineyard.' },
  { id: '6', title: 'Product Launch', category: 'Corporate', image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80', desc: 'Product launch event with live demos.' },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
            Our Portfolio
          </h1>
          <p className="mt-4 text-stone text-lg">
            A selection of weddings and corporate events we’ve brought to life.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="group bg-white rounded-2xl overflow-hidden border border-sand hover:shadow-xl hover:border-stone/50 transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 text-charcoal text-xs font-medium">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h2 className="font-display text-xl font-semibold text-navy">{item.title}</h2>
                <p className="mt-2 text-stone text-sm">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="text-center mt-14">
          <Link
            href="/book"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-navy text-cream font-medium hover:bg-charcoal transition-colors"
          >
            Plan your event
          </Link>
        </div>
      </div>
    </div>
  );
}
