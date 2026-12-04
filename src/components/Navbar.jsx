export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
      <h1 className="text-xl font-bold text-indigo-600">
        MyPortfolio
      </h1>

      <div className="flex gap-5 text-sm font-medium text-slate-600">
        <a href="#about" className="hover:text-indigo-600">About</a>
        <a href="#skills" className="hover:text-indigo-600">Skills</a>
        <a href="#projects" className="hover:text-indigo-600">Projects</a>
      </div>
    </nav>
  );
}
