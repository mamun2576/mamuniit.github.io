import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    title: "Enterprise Network Infrastructure",
    category: "Network Engineering",
    description: "Designed and implemented a complete network infrastructure for a financial institution including VLANs, VPN tunnels, and MikroTik router configurations.",
    technologies: ["MikroTik", "VPN", "Active Directory", "Azure AD"],
    icon: "fa-network-wired",
    gradient: "from-blue-500 to-cyan-500",
    bgGlow: "bg-blue-500/20",
  },
  {
    title: "Banking Core System Integration",
    category: "IT Support",
    description: "Led the integration of CBS with BACH II system, implementing automated SQL reports and real-time monitoring dashboards.",
    technologies: ["SQL Server", "CBS", "BACH II", "PowerShell"],
    icon: "fa-building-columns",
    gradient: "from-emerald-500 to-teal-500",
    bgGlow: "bg-emerald-500/20",
  },
  {
    title: "Insurance Company Website",
    category: "Web Development",
    description: "Developed and maintained the corporate website for Green Delta Insurance with modern UI/UX and optimized performance.",
    technologies: ["WordPress", "PHP", "MySQL", "Bootstrap"],
    icon: "fa-globe",
    gradient: "from-purple-500 to-pink-500",
    bgGlow: "bg-purple-500/20",
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Built a full-featured e-commerce platform with Laravel, including payment gateway integration and inventory management.",
    technologies: ["Laravel", "PHP", "MySQL", "Stripe"],
    icon: "fa-shopping-cart",
    gradient: "from-orange-500 to-red-500",
    bgGlow: "bg-orange-500/20",
  },
  {
    title: "Windows Server Deployment",
    category: "System Administration",
    description: "Set up and configured Windows Server environment with Active Directory, Group Policies, and automated backup solutions.",
    technologies: ["Windows Server", "Active Directory", "GPO", "Backup"],
    icon: "fa-server",
    gradient: "from-indigo-500 to-blue-500",
    bgGlow: "bg-indigo-500/20",
  },
  {
    title: "IT Helpdesk System",
    category: "IT Support",
    description: "Implemented a comprehensive IT helpdesk ticketing system to streamline support requests and improve response times.",
    technologies: ["ITSM", "ServiceNow", "Documentation", "SLA"],
    icon: "fa-headset",
    gradient: "from-rose-500 to-pink-500",
    bgGlow: "bg-rose-500/20",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm mb-6">
            <i className="fas fa-folder-open"></i>
            Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-200 via-cyan-200 to-indigo-200 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-blue-100/60 max-w-2xl mx-auto">
            A showcase of my professional work in IT support, network engineering, and web development
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <AnimatedSection key={index} delay={index * 100} animation="scale">
              <div className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2 h-full">
                {/* Project Header */}
                <div className={`h-36 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                  {/* Floating particles */}
                  <div className="absolute top-4 left-4 w-2 h-2 bg-white/30 rounded-full animate-pulse" />
                  <div className="absolute bottom-6 right-6 w-3 h-3 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
                  <i className={`fas ${project.icon} text-5xl text-white/90 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 relative z-10`}></i>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <span className={`text-xs font-semibold uppercase tracking-wider bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold mt-1 mb-3 text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/60 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 text-xs font-medium rounded-lg bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
