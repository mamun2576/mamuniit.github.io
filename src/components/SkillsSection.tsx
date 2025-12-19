const SkillsSection = () => {
  const skillCategories = [
    {
      title: "IT Support & Networking",
      icon: "fas fa-network-wired",
      skills: ["IT Support Services", "Network Engineering", "LAN/WAN Configuration", "VPN Setup", "MikroTik Router", "MTCNA", "MTCRE"],
      gradient: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/10",
      textColor: "text-orange-500",
    },
    {
      title: "System Administration",
      icon: "fas fa-server",
      skills: ["Windows Server", "Linux Administration", "Active Directory", "Azure AD", "Firewall Configuration", "CBS Management"],
      gradient: "from-amber-500 to-yellow-500",
      bgColor: "bg-amber-500/10",
      textColor: "text-amber-500",
    },
    {
      title: "Web Development",
      icon: "fas fa-code",
      skills: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "PHP", "Laravel", "WordPress", "MySQL"],
      gradient: "from-rose-500 to-pink-500",
      bgColor: "bg-rose-500/10",
      textColor: "text-rose-500",
    },
    {
      title: "Tools & Software",
      icon: "fas fa-tools",
      skills: ["Microsoft Outlook", "SQL Reporting", "Hardware Troubleshooting", "Software Installation", "Database Management"],
      gradient: "from-fuchsia-500 to-purple-500",
      bgColor: "bg-fuchsia-500/10",
      textColor: "text-fuchsia-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-orange-950 dark:via-amber-950 dark:to-yellow-950 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-orange-300/20 dark:bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-amber-300/20 dark:bg-amber-500/10 rounded-full blur-3xl" />
      
      {/* Geometric shapes */}
      <div className="absolute top-32 left-10 w-20 h-20 border-2 border-orange-300/30 dark:border-orange-500/20 rotate-45" />
      <div className="absolute bottom-32 right-10 w-16 h-16 border-2 border-amber-300/30 dark:border-amber-500/20 rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-300 text-sm mb-6">
            <i className="fas fa-cogs"></i>
            Technical Skills
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technical competencies developed through education and professional experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl relative overflow-hidden"
            >
              {/* Hover glow */}
              <div className={`absolute inset-0 ${category.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10`} />
              
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <i className={`${category.icon} text-xl text-white`}></i>
                </div>
                <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex} 
                    className={`px-3 py-1.5 ${category.bgColor} ${category.textColor} dark:text-white/80 text-sm font-medium rounded-lg transition-all duration-200 hover:scale-105`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
