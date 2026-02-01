import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type ServiceCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
};

export function ServiceCard({ icon, title, description, href }: ServiceCardProps) {
  return (
    <div className="group bg-white rounded-2xl p-8 shadow-sm border border-sand hover:shadow-lg hover:border-stone/50 transition-all duration-300">
      <div className="w-14 h-14 rounded-xl bg-sand/60 text-gold flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
        {icon}
      </div>
      <h3 className="font-display text-xl font-semibold text-navy mb-3">{title}</h3>
      <p className="text-stone text-base leading-relaxed mb-6">{description}</p>
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-navy font-medium hover:text-gold transition-colors"
      >
        Learn more <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
