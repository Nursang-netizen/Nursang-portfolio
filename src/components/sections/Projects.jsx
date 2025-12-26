import { RevealOnScroll } from "./RevealOnScroll";

export const Projects = () => {
  const projects = [
    {
      title: "The NGO Platform",
      description: "A comprehensive platform helping students access educational resources and mentorship opportunities.",
      technologies: ["React", "Node.js", "AWS", "Docker", "MongoDB"],
    },
    {
      title: "E-Commerce Dashboard",
      description: "Real-time analytics dashboard for e-commerce businesses with interactive visualizations.",
      technologies: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    }
  ];

  return (
    <RevealOnScroll>
      <section 
        id="projects" 
        className="min-h-screen flex items-center py-20"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Featured Projects
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="group p-8 rounded-xl border border-white/10 bg-white/5 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] transition-all duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg mb-6 flex items-center justify-center">
                  <div className="text-5xl opacity-50 group-hover:opacity-100 transition-opacity">
                    {index === 0 ? "🌍" : "📊"}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="bg-blue-500/10 text-blue-400 py-1.5 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
};