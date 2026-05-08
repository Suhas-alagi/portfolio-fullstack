import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6"
    >

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-center"
      >

        <h2 className="text-6xl md:text-8xl font-bold mb-6">
          Hi, I'm Suhas Alagi
        </h2>

        <p className="text-gray-400 text-xl md:text-2xl mb-8">
          Java Full Stack Developer
        </p>

        <button className="bg-white text-black px-8 py-3 rounded-full text-lg font-semibold hover:scale-105 transition">
          View Projects
        </button>

      </motion.div>

    </section>
  );
}

export default Hero;