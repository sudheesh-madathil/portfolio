const projects = [
  {
    title: "Pokémon Browser",
    desc: "A React app that displays Pokémon data using PokéAPI with search and pagination.",
    link: "https://pok-mon-browser-7frz.vercel.app/",
  },
  {
    title: "Voter Analyzer",
    desc: "A full-stack app for managing and analyzing voter data with charts.",
    link: "#",
  },
  {
    title: "Portfolio Site",
    desc: "My personal portfolio built with React and Tailwind CSS.",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-8 bg-gray-950 text-center">
      <h3 className="text-3xl font-semibold text-blue-400 mb-10">Projects</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-blue-500/30 transition"
          >
            <h4 className="text-2xl font-semibold mb-2 text-blue-400">
              {project.title}
            </h4>
            <p className="text-gray-400 mb-4">{project.desc}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
