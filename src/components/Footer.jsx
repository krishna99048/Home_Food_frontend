import { Link } from 'react-router-dom';
import { UtensilsCrossed, Github, Twitter, Instagram, Heart, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    Platform: [
      { label: 'Browse Meals', to: '/meals' },
      { label: 'Become a Cook', to: '/register' },
      { label: 'How it Works', to: '/#how-it-works' },
      { label: 'Featured Kitchens', to: '/meals' },
    ],
    Company: [
      { label: 'Our Story', to: '/about' },
      { label: 'Blog', to: '#' },
      { label: 'Careers', to: '#' },
      { label: 'Press Kit', to: '#' },
    ],
    Legal: [
      { label: 'Privacy Policy', to: '#' },
      { label: 'Terms of Service', to: '#' },
      { label: 'Cookie Policy', to: '#' },
      { label: 'Refund Policy', to: '#' },
    ],
  };

  return (
    <footer className="bg-secondary-950 text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px] -mr-48 -mt-48" />
      
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-20">
          {/* Brand & Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow">
                <UtensilsCrossed size={22} className="text-white" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">
                Ghar<span className="text-primary-500 italic">Bhojan</span>
              </span>
            </Link>
            <p className="text-secondary-400 text-lg leading-relaxed mb-8 max-w-sm">
              Savor the authentic taste of home. We connect passionate home cooks with food lovers who appreciate real food made with real love.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-secondary-400 hover:text-primary-500 transition-colors">
                <Mail size={18} />
                <span className="text-sm font-medium">hello@gharbhojan.com</span>
              </div>
              <div className="flex items-center gap-3 text-secondary-400">
                <Phone size={18} />
                <span className="text-sm font-medium">+91 98765 43210</span>
              </div>
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group} className="lg:col-span-1">
              <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-widest text-xs">{group}</h4>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-secondary-400 hover:text-primary-500 transition-colors duration-300 flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-primary-500 mr-0 group-hover:mr-2 transition-all" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-secondary-400 text-sm mb-6">Get recipes and updates delivered to your inbox.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-secondary-900 border border-secondary-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-primary-500 transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-primary-500 text-white p-2 rounded-xl hover:bg-primary-600 transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-secondary-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <p className="text-secondary-500 text-sm">
              © {currentYear} GharBhojan. All rights reserved.
            </p>
            <div className="hidden md:flex items-center gap-4 border-l border-secondary-900 pl-6">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-secondary-500 hover:text-primary-500 transition-colors duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-secondary-500 text-sm font-medium">
            Handcrafted with <Heart size={16} className="text-red-500 fill-red-500" /> in India
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

