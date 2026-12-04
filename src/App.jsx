import Navbar from './components/Navbar';
import ProfileHeader from './components/ProfileHeader';
import SkillList from './components/SkillList';
import ProjectCard from './components/ProjectCard';

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Tailwind CSS',
  'Git & GitHub',
];

const projects = [
  {
    id: 1,
    title: 'StudyFlow',
    description:
      'A student productivity application for managing tasks, tracking progress and organizing study activities.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
  },
  {
    id: 2,
    title: 'MoneyTrack',
    description:
      'A personal expense tracking application for managing income, expenses and monthly budgets.',
    technologies: ['React', 'CSS', 'JavaScript'],
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6">
        <ProfileHeader
          name="Iradukunda Flora"
          role="Frontend Developer"
          city="Kigali, Rwanda"
          bio="I am a Mechanical Engineering graduate transitioning into frontend development. I enjoy building responsive, user-friendly web applications using modern web technologies."
        />

        <SkillList skills={skills} />

        <section id="projects" className="py-10">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
            My Projects
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        © 2026 Iradukunda Flora. Built with React and Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;
