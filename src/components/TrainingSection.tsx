const TrainingSection = () => {
  const trainings = [
    {
      title: "Windows Server Administration",
      provider: "Innovate IT Service",
      icon: "fab fa-windows",
      gradient: "from-sky-500 to-blue-500",
    },
    {
      title: "PHP & Laravel Development",
      provider: "HR Venture",
      icon: "fab fa-laravel",
      gradient: "from-cyan-500 to-teal-500",
    },
    {
      title: "Web Design (HTML, CSS, Bootstrap)",
      provider: "Professional Training",
      icon: "fab fa-html5",
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      title: "IT Support Service",
      provider: "Pencilbox Training Center",
      icon: "fas fa-headset",
      gradient: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-50 dark:from-sky-950 dark:via-cyan-950 dark:to-blue-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-sky-300/20 dark:bg-sky-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-300/20 dark:bg-cyan-500/10 rounded-full blur-3xl" />
      
      {/* Floating shapes */}
      <div className="absolute top-20 left-20 w-4 h-4 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
      <div className="absolute bottom-32 right-32 w-3 h-3 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0.5s" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-300 text-sm mb-6">
            <i className="fas fa-certificate"></i>
            Certifications
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-sky-600 to-cyan-600 dark:from-sky-400 dark:to-cyan-400 bg-clip-text text-transparent">
            Training & Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-cyan-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional development and specialized training
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {trainings.map((training, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-transparent transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl text-center relative overflow-hidden"
            >
              {/* Gradient border on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${training.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`} />
              
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${training.gradient} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                <i className={`${training.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="font-semibold mb-2 text-foreground">{training.title}</h3>
              <p className="text-sm text-muted-foreground">{training.provider}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;
