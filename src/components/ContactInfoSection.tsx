const ContactInfoSection = () => {
  const contactItems = [
    {
      icon: "fas fa-phone",
      label: "Phone",
      values: ["01766284374", "01401724080"],
      href: "tel:+8801766284374",
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      icon: "fas fa-envelope",
      label: "Email",
      values: ["mamun191152576@gmail.com"],
      href: "mailto:mamun191152576@gmail.com",
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      icon: "fas fa-map-marker-alt",
      label: "Address",
      values: ["K-130, Kazibari Masjid Sarak", "Kuril, Vatara, Dhaka"],
      href: null,
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section id="contact-info" className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactItems.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <i className={`${item.icon} text-xl text-white`}></i>
              </div>
              <div>
                <p className="text-sm text-white/50 mb-1">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="font-medium text-white hover:text-cyan-400 transition-colors"
                  >
                    {item.values.join(" | ")}
                  </a>
                ) : (
                  <p className="font-medium text-white">
                    {item.values.map((v, i) => (
                      <span key={i} className="block">
                        {v}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfoSection;
