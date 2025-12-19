const EmploymentHistorySection = () => {
  const experiences = [
    {
      period: "2024 – Present",
      title: "Assistant Officer",
      company: "First Security Islami Bank Ltd",
      description:
        "Managing corporate IT infrastructure including networking, Active Directory, Azure AD, SQL reporting, Core Banking System (CBS), MikroTik configuration, and VPN management.",
      skills: ["Networking", "Active Directory", "Azure AD", "SQL Reports", "CBS", "MikroTik", "VPN"],
      color: "emerald",
    },
    {
      period: "2023 – 2024",
      title: "Senior Executive Officer (IT)",
      company: "Green Delta Insurance Company Ltd",
      description:
        "Provided comprehensive corporate IT support, maintained company websites, developed and implemented IT policies, and ensured smooth operation of all technical systems.",
      skills: ["Corporate IT Support", "Website Maintenance", "IT Policies", "System Administration"],
      color: "blue",
    },
    {
      period: "2023",
      title: "IT & Web Developer",
      company: "Ababil Group",
      description:
        "Managed Windows Server and Linux environments, configured firewalls, designed and maintained LAN/WAN networks, and implemented MikroTik solutions.",
      skills: ["Windows Server", "Linux", "Firewalls", "LAN/WAN", "MikroTik"],
      color: "purple",
    },
    {
      period: "2022",
      title: "Web Developer",
      company: "Fraction Digital",
      description:
        "Specialized in WordPress development, creating responsive and user-friendly websites for various clients with focus on performance and SEO.",
      skills: ["WordPress", "Web Development", "Responsive Design"],
      color: "orange",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { gradient: string; badge: string; dot: string; border: string }> = {
      emerald: {
        gradient: "from-emerald-500 to-teal-500",
        badge: "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400",
        dot: "bg-gradient-to-br from-emerald-500 to-teal-500",
        border: "hover:border-emerald-500/30",
      },
      blue: {
        gradient: "from-blue-500 to-cyan-500",
        badge: "bg-blue-500/10 text-blue-500 dark:text-blue-400",
        dot: "bg-gradient-to-br from-blue-500 to-cyan-500",
        border: "hover:border-blue-500/30",
      },
      purple: {
        gradient: "from-purple-500 to-pink-500",
        badge: "bg-purple-500/10 text-purple-500 dark:text-purple-400",
        dot: "bg-gradient-to-br from-purple-500 to-pink-500",
        border: "hover:border-purple-500/30",
      },
      orange: {
        gradient: "from-orange-500 to-amber-500",
        badge: "bg-orange-500/10 text-orange-500 dark:text-orange-400",
        dot: "bg-gradient-to-br from-orange-500 to-amber-500",
        border: "hover:border-orange-500/30",
      },
    };
    return colors[color];
  };

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-950 via-teal-900 to-cyan-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm mb-6">
            <i className="fas fa-briefcase"></i>
            Work Experience
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent">
            Employment History
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-emerald-100/60 max-w-2xl mx-auto">
            My professional journey in IT and web development
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-teal-500 to-cyan-500 md:-translate-x-1/2"></div>

            {experiences.map((exp, index) => {
              const colors = getColorClasses(exp.color);
              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-0 md:left-1/2 top-0 w-5 h-5 rounded-full ${colors.dot} md:-translate-x-1/2 z-10 shadow-lg ring-4 ring-emerald-950`}></div>

                  {/* Content */}
                  <div className="md:w-1/2 pl-10 md:pl-0">
                    <div
                      className={`bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 ${colors.border} transition-all duration-300 hover:-translate-y-1 ${
                        index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                      }`}
                    >
                      <span className={`inline-block px-3 py-1 ${colors.badge} text-sm font-medium rounded-full mb-3`}>
                        {exp.period}
                      </span>
                      <h3 className="text-xl font-bold mb-1 text-white">{exp.title}</h3>
                      <p className="text-emerald-300 font-medium mb-3">{exp.company}</p>
                      <p className="text-white/60 text-sm mb-4">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="px-2 py-1 bg-white/10 text-white/80 text-xs rounded-lg"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmploymentHistorySection;
