const LanguageSection = () => {
  const languages = [
    {
      name: "English",
      reading: 90,
      writing: 85,
      speaking: 70,
      flag: "🇬🇧",
    },
    {
      name: "Bangla",
      reading: 100,
      writing: 100,
      speaking: 100,
      flag: "🇧🇩",
    },
  ];

  const getLevel = (percent: number) => {
    if (percent >= 90) return { label: "Excellent", color: "from-emerald-500 to-green-500" };
    if (percent >= 70) return { label: "High", color: "from-blue-500 to-cyan-500" };
    if (percent >= 50) return { label: "Medium", color: "from-amber-500 to-yellow-500" };
    return { label: "Basic", color: "from-orange-500 to-red-500" };
  };

  return (
    <section className="py-20 bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
      <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: "0.7s" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-sm mb-6">
            <i className="fas fa-globe"></i>
            Communication
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-violet-200 via-purple-200 to-indigo-200 bg-clip-text text-transparent">
            Language Proficiency
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-purple-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-violet-100/60 max-w-2xl mx-auto">
            Communication skills in multiple languages
          </p>
        </div>

        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-violet-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl">{lang.flag}</span>
                <h3 className="text-2xl font-bold text-white">{lang.name}</h3>
              </div>
              
              <div className="space-y-5">
                {[
                  { label: "Reading", value: lang.reading },
                  { label: "Writing", value: lang.writing },
                  { label: "Speaking", value: lang.speaking },
                ].map((skill, skillIndex) => {
                  const level = getLevel(skill.value);
                  return (
                    <div key={skillIndex}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white/70">{skill.label}</span>
                        <span className="font-medium text-white">{level.label}</span>
                      </div>
                      <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${level.color} rounded-full transition-all duration-700 ease-out`}
                          style={{ width: `${skill.value}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LanguageSection;
