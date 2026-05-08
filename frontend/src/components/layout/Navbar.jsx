function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md text-white z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-2xl font-bold">
          Suhas Alagi
        </h1>

        <ul className="hidden md:flex gap-8 text-lg">

          <li>
            <a href="#home" className="hover:text-gray-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-gray-400 transition">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-gray-400 transition">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-gray-400 transition">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-gray-400 transition">
              Contact
            </a>
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;