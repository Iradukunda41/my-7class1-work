export default function ProfileHeader({ name, role, city, bio }) {
  return (
    <section id="about" className="py-12 text-center">
      <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-indigo-100 text-4xl font-bold text-indigo-600">
        {name.charAt(0)}
      </div>

      <h1 className="mb-2 text-4xl font-bold text-slate-900">
        {name}
      </h1>

      <p className="mb-2 text-lg font-semibold text-indigo-600">
        {role}
      </p>

      <p className="mb-4 text-sm text-slate-500">
        {city}
      </p>

      <p className="mx-auto max-w-xl leading-7 text-slate-600">
        {bio}
      </p>
    </section>
  );
}
