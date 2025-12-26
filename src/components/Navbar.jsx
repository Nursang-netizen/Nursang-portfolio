export const Navbar = ({ menuOpen, setMenuOpen }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-30 px-6 py-4 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          nursang.port
        </a>
        
        <div className="hidden md:flex space-x-8">
          <a href="#home" className="text-gray-300 hover:text-white transition-colors duration-200">Home</a>
          <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">About</a>
          <a href="#projects" className="text-gray-300 hover:text-white transition-colors duration-200">Projects</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contact</a>
        </div>
        
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl focus:outline-none"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
};