import profilePhoto from "@/assets/profile-photo.jpg";
import { useEffect, useRef } from "react";

const HeroSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connecting lines
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      // Draw and update particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      requestAnimationFrame(animate);
    };
    animate();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <section className="hero-modern min-h-screen flex items-center relative overflow-hidden">
      {/* Animated Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/10 to-blue-500/10 rounded-full blur-3xl" />

      {/* Floating Geometric Shapes */}
      <div className="absolute top-32 right-20 w-20 h-20 border-2 border-white/10 rotate-45 animate-float" />
      <div className="absolute bottom-40 left-20 w-16 h-16 border-2 border-white/10 rounded-full animate-float-delayed" />
      <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-white/5 rotate-12 animate-float" style={{ animationDelay: "0.5s" }} />
      <div className="absolute bottom-1/3 left-1/3 w-8 h-8 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full animate-float-delayed" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 z-0" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Profile Photo with Glow Effect */}
          <div className="animate-fade-up">
            <div className="relative group">
              {/* Glow ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full opacity-50 blur-xl group-hover:opacity-75 transition-opacity duration-500 animate-spin-slow" />
              
              {/* Photo container */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Al Mamun - IT Support Engineer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Status badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full text-white text-sm font-medium shadow-lg flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                Available for hire
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left text-white flex-1">
            <div className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-4 animate-fade-up">
              <span className="mr-2">👋</span> Welcome to my portfolio
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4 animate-fade-up animate-delay-100">
              <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                AL MAMUN
              </span>
            </h1>
            
            <div className="relative mb-6 animate-fade-up animate-delay-200">
              <p className="text-xl md:text-2xl text-white/90 font-light">
                <span className="text-cyan-400">IT Support Engineer</span>
                <span className="mx-3 text-white/30">|</span>
                <span className="text-blue-400">Web Developer</span>
                <span className="mx-3 text-white/30">|</span>
                <span className="text-purple-400">Network Admin</span>
              </p>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-2 text-white/70 mb-8 animate-fade-up animate-delay-200">
              <i className="fas fa-map-marker-alt text-cyan-400"></i>
              <span>Dhaka, Bangladesh</span>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-8 mb-8 animate-fade-up animate-delay-300">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">3+</div>
                <div className="text-sm text-white/60">Years Exp.</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">20+</div>
                <div className="text-sm text-white/60">Projects</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">3.63</div>
                <div className="text-sm text-white/60">CGPA</div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-8 animate-fade-up animate-delay-300">
              <a
                href="https://www.facebook.com/profile.php?id=100011639588964"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-modern group"
                aria-label="Facebook Profile"
              >
                <i className="fab fa-facebook-f text-lg group-hover:scale-110 transition-transform"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/al-mamun-935a86182/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-modern group"
                aria-label="LinkedIn Profile"
              >
                <i className="fab fa-linkedin-in text-lg group-hover:scale-110 transition-transform"></i>
              </a>
              <a
                href="https://github.com/mamun2576"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-modern group"
                aria-label="GitHub Profile"
              >
                <i className="fab fa-github text-lg group-hover:scale-110 transition-transform"></i>
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-up animate-delay-400">
              <a 
                href="/Al-Mamun-CV.pdf" 
                download="Al-Mamun-CV.pdf"
                className="btn-modern-primary group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <i className="fas fa-download"></i>
                  Download CV
                </span>
              </a>
              <a href="#contact" className="btn-modern-secondary group">
                <span className="flex items-center gap-2">
                  <i className="fas fa-envelope"></i>
                  Contact Me
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <a href="#about" className="flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <i className="fas fa-chevron-down text-2xl"></i>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
