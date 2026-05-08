import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="bg-zinc-950 text-white py-24 px-6 overflow-hidden"
    >

      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="text-5xl font-bold mb-16 text-center"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 2,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
              alt="profile"
              className="rounded-3xl shadow-2xl hover:scale-[1.03] transition duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1.6,
              ease: "easeOut",
              delay: 0.2,
            }}
            viewport={{ once: true }}
          >

            <h3 className="text-3xl font-semibold mb-6">
              Java Full Stack Developer
            </h3>

            <p className="text-gray-400 text-lg leading-8 mb-6">
              I am passionate about building modern web applications
              using Java, Spring Boot, React, and MongoDB.
              I love creating responsive, scalable, and user-friendly systems.
            </p>

            <p className="text-gray-400 text-lg leading-8">
              Currently focused on mastering full stack development,
              deployment, cloud technologies, and real-world project architecture.
            </p>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default About;