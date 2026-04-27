import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-xl font-bold tracking-tighter text-white">
              ANTIGRAVITY<span className="text-primary-500">.</span>
            </Link>
            <p className="mt-4 text-slate-400 max-w-xs leading-relaxed">
              Pushing the boundaries of digital experiences with state-of-the-art design and engineering.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-slate-400 hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-primary-400 transition-colors">About</Link></li>
              <li><Link to="/blog" className="text-slate-400 hover:text-primary-400 transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-primary-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link to="#" className="text-slate-400 hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-slate-400 hover:text-primary-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Antigravity. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
