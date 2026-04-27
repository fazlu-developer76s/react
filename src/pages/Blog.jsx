const Blog = () => {
  const posts = [
    { title: 'The Evolution of React 19', date: 'April 20, 2026', category: 'Development' },
    { title: 'Design Trends for the Future', date: 'April 15, 2026', category: 'Design' },
    { title: 'Optimizing for Core Web Vitals', date: 'April 10, 2026', category: 'Performance' },
  ];

  return (
    <div className="py-24 pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Insights & <span className="gradient-text">Updates</span></h1>
          <p className="text-slate-400">Our latest thoughts on design, technology, and business.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article key={i} className="glass-card overflow-hidden group cursor-pointer">
              <div className="h-48 bg-slate-900 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 group-hover:scale-110 transition-all duration-500 flex items-center justify-center text-slate-700">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs font-semibold tracking-wider text-primary-400 uppercase mb-3">
                  <span>{post.category}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-600" />
                  <span className="text-slate-500">{post.date}</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors">
                  {post.title}
                </h2>
                <div className="flex items-center text-primary-500 font-medium group-hover:gap-2 transition-all">
                  Read More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
