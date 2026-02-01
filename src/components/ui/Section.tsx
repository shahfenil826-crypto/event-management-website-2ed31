import { clsx } from 'clsx';

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  title?: string;
  subtitle?: string;
};

export function Section({ id, children, className, innerClassName, title, subtitle }: SectionProps) {
  return (
    <section id={id} className={clsx('py-16 md:py-24', className)}>
      <div className={clsx('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', innerClassName)}>
        {(title || subtitle) && (
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            {title && (
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-stone text-lg">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
