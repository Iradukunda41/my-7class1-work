export default function ProjectCard({ title, description, technologies }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <h3 className="mb-3 text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mb-5 leading-6 text-slate-600">
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
          >
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}
