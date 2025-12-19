const CareerObjectiveSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-950 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-purple-500/20 rounded-full" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-indigo-500/20 rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-sm mb-6">
            <i className="fas fa-bullseye"></i>
            My Vision
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-200 bg-clip-text text-transparent">
            Career Objective
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-purple-100/80 leading-relaxed">
            A dedicated and results-driven IT professional seeking to leverage my expertise in 
            <span className="text-pink-300 font-semibold"> Web Development</span> and 
            <span className="text-cyan-300 font-semibold"> IT Support Services</span> to contribute to 
            organizational growth while continuously enhancing my technical skills. With a strong 
            foundation in networking, system administration, and full-stack web development, I am 
            committed to delivering innovative solutions that optimize business processes and improve 
            user experiences. My goal is to work in a dynamic environment where I can apply my problem-solving 
            abilities and passion for technology to drive meaningful impact.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CareerObjectiveSection;
