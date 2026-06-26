export default function Heading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <>
      {subtitle && (
        <p className="mb-3 uppercase tracking-[0.35em] text-gray-500">
          {subtitle}
        </p>
      )}

      <h2 className="text-5xl md:text-6xl font-bold">
        {title}
      </h2>
    </>
  );
}