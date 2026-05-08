import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaEnvelope,
  FaXTwitter,
} from "react-icons/fa6";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-black text-white py-24 px-6"
    >

      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-5xl font-bold mb-8">
          Contact Me
        </h2>

        <p className="text-gray-400 text-lg mb-12">
          Let’s build something amazing together.
        </p>

        <div className="flex justify-center gap-6 mb-12 text-3xl">

          <a
            href="https://linkedin.com"
            target="_blank"
            className="hover:text-blue-400 transition hover:scale-125"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com"
            target="_blank"
            className="hover:text-gray-300 transition hover:scale-125"
          >
            <FaGithub />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            className="hover:text-pink-400 transition hover:scale-125"
          >
            <FaInstagram />
          </a>

          <a
            href="https://x.com"
            target="_blank"
            className="hover:text-white transition hover:scale-125"
          >
            <FaXTwitter />
          </a>

          <a
            href="mailto:suhasalagi20@gmail.com"
            className="hover:text-red-400 transition hover:scale-125"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;