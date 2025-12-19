const AcademicSection = () => {
  const qualifications = [
    {
      degree: "MSc in Computer Science",
      institution: "Jahangirnagar University",
      year: "Enrolled",
      result: "In Progress",
      icon: "fas fa-graduation-cap",
      color: "rose",
    },
    {
      degree: "BSc in Computer Science & Engineering",
      institution: "Daffodil International University",
      year: "2021",
      result: "CGPA 3.63",
      icon: "fas fa-university",
      color: "pink",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Sylhet Govt. College",
      year: "2016",
      result: "GPA 4.50",
      icon: "fas fa-school",
      color: "fuchsia",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Sarail Pilot High School",
      year: "2014",
      result: "GPA 4.56",
      icon: "fas fa-book",
      color: "purple",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { gradient: string; bg: string; text: string }> = {
      rose: { gradient: "from-rose-500 to-pink-500", bg: "bg-rose-500/10", text: "text-rose-500" },
      pink: { gradient: "from-pink-500 to-fuchsia-500", bg: "bg-pink-500/10", text: "text-pink-500" },
      fuchsia: { gradient: "from-fuchsia-500 to-purple-500", bg: "bg-fuchsia-500/10", text: "text-fuchsia-500" },
      purple: { gradient: "from-purple-500 to-violet-500", bg: "bg-purple-500/10", text: "text-purple-500" },
    };
    return colors[color];
  };

  return (
    <section className="py-20 bg-gradient-to-br from-rose-950 via-pink-900 to-fuchsia-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-sm mb-6">
            <i className="fas fa-graduation-cap"></i>
            Education
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-rose-200 via-pink-200 to-fuchsia-200 bg-clip-text text-transparent">
            Academic Qualifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-pink-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-rose-100/60 max-w-2xl mx-auto">
            Educational background and achievements
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {qualifications.map((qual, index) => {
            const colors = getColorClasses(qual.color);
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-rose-500/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <i className={`${qual.icon} text-xl text-white`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white mb-1">{qual.degree}</h3>
                    <p className="text-rose-300 text-sm mb-2">{qual.institution}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-white/50 text-sm">{qual.year}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}>
                        {qual.result}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AcademicSection;
