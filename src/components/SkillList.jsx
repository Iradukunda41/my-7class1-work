export default function SkillList({ skills }) {
  return (
    <section id="skills" className="py-10">
      <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
        My Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-indigo-100 px-5 py-2 text-sm font-medium text-indigo-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
