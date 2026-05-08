const projects = [
  {
    title: "Smart LMS",
    description:
      "A modern Learning Management System with analytics and student tracking.",
  },
  {
    title: "Alumni Association Platform",
    description:
      "A platform connecting alumni and students with networking and donation features.",
  },
  {
    title: "PR Automobiles",
    description:
      "A full stack automobile servicing and spare parts management system.",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-zinc-950 text-white py-24 px-6"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-black border border-zinc-800 p-8 rounded-3xl hover:-translate-y-2 transition duration-300 shadow-xl"
            >

              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7 mb-6">
                {project.description}
              </p>

              <button className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition">
                View Project
              </button>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;