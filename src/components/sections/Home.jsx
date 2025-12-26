import { RevealOnScroll } from "./RevealOnScroll";

export const Home = () => {
  return (
    <RevealOnScroll>
      <section 
        id="home" 
        className="min-h-screen flex items-center justify-center px-4"
      >
        <div className="text-center z-10 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-tight">
            Hi, I'm Nursang Sherpa
          </h1>

          <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
            I am a passionate developer creating amazing web experiences. This website showcases my journey and projects.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4"> 
            <a 
              href="#projects" 
              className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-8 rounded-lg font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-blue-500/50 hover:border-blue-500 text-blue-400 hover:text-blue-300 py-3 px-8 rounded-lg font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
};