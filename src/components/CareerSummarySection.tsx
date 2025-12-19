const CareerSummarySection = () => {
  const highlights = [
    {
      icon: "fas fa-graduation-cap",
      title: "BSc in CSE",
      description: "Daffodil International University with CGPA 3.63",
      gradient: "from-blue-500 to-cyan-500",
      bgGlow: "bg-blue-500/20",
    },
    {
      icon: "fas fa-network-wired",
      title: "Networking Expert",
      description: "Proficient in LAN/WAN, VPN, MikroTik, and network security",
      gradient: "from-emerald-500 to-teal-500",
      bgGlow: "bg-emerald-500/20",
    },
    {
      icon: "fas fa-server",
      title: "System Administration",
      description: "Windows Server, Linux, Active Directory, Azure AD",
      gradient: "from-orange-500 to-amber-500",
      bgGlow: "bg-orange-500/20",
    },
    {
      icon: "fas fa-code",
      title: "Web Development",
      description: "HTML, CSS, Bootstrap, PHP, Laravel, WordPress",
      gradient: "from-pink-500 to-rose-500",
      bgGlow: "bg-pink-500/20",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-200/30 dark:bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-200/30 dark:bg-indigo-500/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 text-sm mb-6">
            <i className="fas fa-chart-line"></i>
            Overview
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Career Summary
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A snapshot of my professional journey and core competencies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-transparent transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Glow effect on hover */}
              <div className={`absolute inset-0 ${item.bgGlow} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
              
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <i className={`${item.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="font-bold text-lg mb-2 text-center text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm text-center">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerSummarySection;
