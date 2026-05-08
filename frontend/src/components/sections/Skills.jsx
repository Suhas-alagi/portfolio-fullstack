import { motion } from "framer-motion";

const skills = [
  "Java",
  "Spring Boot",
  "React",
  "MongoDB",
  "MySQL",
  "JavaScript",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Git & GitHub",
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-black text-white py-24 px-6"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-zinc-900 p-8 rounded-2xl text-center hover:scale-105 transition duration-300 shadow-lg"
            >
              <h3 className="text-xl font-semibold">
                {skill}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;