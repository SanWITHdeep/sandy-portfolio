type Props = {
  badge?: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  badge,
  title,
  description,
}: Props) {
  return (
    <div className="max-w-3xl">
      {badge && (
        <span className="text-xs uppercase tracking-[0.35em] text-blue-400">
          {badge}
        </span>
      )}

      <h2 className="mt-4 text-5xl font-bold">{title}</h2>

      {description && (
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
}