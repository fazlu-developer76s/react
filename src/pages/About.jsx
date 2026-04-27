const About = () => {
  return (
    <div className="py-24 pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
              Engineering the <span className="gradient-text">Future</span>
            </h1>
            <p className="text-lg text-slate-400 mb-6 leading-relaxed">
              Founded on the principles of precision and innovation, Antigravity is a boutique 
              digital agency dedicated to crafting high-end web experiences.
            </p>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              We believe that the web should be more than just functional; it should be 
              beautiful, responsive, and alive. Our team of expert designers and developers 
              work at the intersection of art and technology.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">100+</h3>
                <p className="text-slate-500">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">15+</h3>
                <p className="text-slate-500">Industry Awards</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square glass-card overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="h-full w-full bg-slate-900 flex items-center justify-center p-12">
                 <svg className="w-24 h-24 text-primary-500/20" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                 </svg>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-600 rounded-full blur-3xl opacity-20 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;