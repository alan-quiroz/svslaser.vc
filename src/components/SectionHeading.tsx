import { useReveal } from '@/hooks/useReveal';

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: Props) {
  const { ref, className } = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`${className} mx-auto max-w-2xl text-center`}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-ember-300">
        {eyebrow}
      </p>
      <h2 className="font-display mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <div
        className="glow-line mx-auto mt-6 h-px w-24"
        aria-hidden
      />
      {description && (
        <p className="mt-6 text-base leading-relaxed text-slate-400">{description}</p>
      )}
    </div>
  );
}
