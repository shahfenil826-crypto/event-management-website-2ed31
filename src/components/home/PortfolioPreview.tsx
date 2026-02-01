import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

const items = [
  {
    id: '1',
    title: 'Garden Estate Wedding',
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  },
  {
    id: '2',
    title: 'Tech Summit 2024',
    category: 'Corporate',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
  },
  {
    id: '3',
    title: 'Lakeside Celebration',
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80',
  },
  {
    id: '4',
    title: 'Annual Gala Dinner',
    category: 'Corporate',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
  },
];

export function PortfolioPreview() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-navy">
          Our Portfolio
        </h2>
        <p className="mt-4 text-stone">
          A glimpse at recent weddings and corporate events we’ve brought to life.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/portfolio#${item.id}`}
            className="group block rounded-2xl overflow-hidden bg-sand/50 aspect-[4/5] relative"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-cream translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <span className="text-xs font-medium text-gold uppercase tracking-wider">{item.category}</span>
              <p className="font-display text-lg font-semibold">{item.title}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="text-center mt-10">
        <Button href="/portfolio" variant="outline" size="lg">
          View Full Gallery
        </Button>
      </div>
    </div>
  );
}
