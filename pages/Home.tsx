
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ChevronRight, Star, ArrowRight, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PortfolioItem, PricingPackage, Testimonial } from '../types';
import { SERVICES } from '../constants';

interface HomeProps {
  portfolio: PortfolioItem[];
  packages: PricingPackage[];
  testimonials: Testimonial[];
}

const Home: React.FC<HomeProps> = ({ portfolio, packages, testimonials }) => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&q=80&w=1920" 
            alt="Lombok Hero" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif mb-6 leading-tight"
          >
            Capturing the Soul <br /> of Lombok
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-10 font-light"
          >
            Premium photography for travelers, couples, and brands who value authentic moments and high-end visual storytelling.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <Link to="/portfolio" className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-medium transition-all shadow-lg">
              Explore Portfolio
            </Link>
            <Link to="/#pricing" className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-10 py-4 rounded-full text-lg font-medium border border-white/30 transition-all">
              View Packages
            </Link>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 text-white/50"
        >
          <ArrowRight size={30} className="rotate-90" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">What We Do</span>
            <h2 className="text-4xl md:text-6xl font-serif mt-4">Professional Services</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={service.id}
                whileHover={{ y: -10 }}
                className="group relative h-[500px] overflow-hidden rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 text-white">
                  <h3 className="text-3xl font-serif mb-2">{service.title}</h3>
                  <p className="text-white/70 mb-6 font-light leading-relaxed">{service.description}</p>
                  <a 
                    href={`https://wa.me/6281234567890?text=Hello! I'm interested in the ${service.title} photoshoot service.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-orange-400 font-bold uppercase tracking-widest text-xs group/btn"
                  >
                    Book Now <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Highlight (Masonry Look) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Visual Journey</span>
              <h2 className="text-4xl md:text-6xl font-serif mt-4">Selected Works</h2>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-neutral-800 font-medium hover:text-orange-500 transition-colors">
              View Full Gallery <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="masonry">
            {portfolio.slice(0, 6).map((item) => (
              <div key={item.id} className="masonry-item relative group overflow-hidden rounded-xl bg-neutral-100 border border-neutral-100 shadow-sm">
                <img src={item.url} alt={item.title} className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                  <p className="text-xs uppercase tracking-widest text-orange-400 mb-1">{item.category}</p>
                  <h4 className="text-xl font-serif">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Investment</span>
            <h2 className="text-4xl md:text-6xl font-serif mt-4">Pricing Packages</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div 
                key={pkg.id} 
                className={`relative p-10 rounded-3xl transition-all hover:shadow-2xl ${pkg.isPopular ? 'bg-neutral-900 text-white scale-105 shadow-xl' : 'bg-white border border-neutral-100'}`}
              >
                {pkg.isPopular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</span>
                )}
                <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">{pkg.price}</span>
                  <span className={`${pkg.isPopular ? 'text-white/60' : 'text-neutral-400'}`}>/ package</span>
                </div>
                <div className="flex items-center gap-2 mb-8 text-orange-500">
                  <Clock size={16} />
                  <span className="text-sm font-medium">{pkg.duration} photoshoot</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-light">
                      <ShieldCheck size={18} className="text-orange-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a 
                  href={`https://wa.me/6281234567890?text=Hello! I'm interested in the ${pkg.name} package.`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`block w-full text-center py-4 rounded-full font-bold transition-colors ${pkg.isPopular ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-neutral-900 hover:bg-neutral-800 text-white'}`}
                >
                  Book This Package
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
            <img 
              src="https://picsum.photos/seed/photographer/800/1000" 
              alt="Photographer Profile" 
              className="relative w-full h-[600px] object-cover rounded-2xl shadow-2xl grayscale"
            />
            <div className="absolute -bottom-6 -right-6 bg-orange-500 p-8 rounded-2xl text-white shadow-xl max-w-xs">
              <Star size={32} className="mb-4 fill-white" />
              <p className="text-lg font-serif italic">"Photography is the only language that can be understood anywhere in the world."</p>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Behind the lens</span>
            <h2 className="text-4xl md:text-6xl font-serif mt-4 mb-8">Capturing Moments, Creating Art.</h2>
            <p className="text-lg text-neutral-600 leading-relaxed mb-6">
              Hello, I'm Andi, the founder of Lombok Photoshoot. Born and raised in these islands, I’ve spent the last 10 years mastering the interplay of light and landscape.
            </p>
            <p className="text-lg text-neutral-600 leading-relaxed mb-10">
              Our approach is minimalist and authentic. We believe the best photos aren't staged; they are found in the quiet glances, the laughter after a wave hits, and the golden silence of a Lombok sunset.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-neutral-100 pt-10">
              <div>
                <h4 className="text-3xl font-serif font-bold text-orange-500">10+</h4>
                <p className="text-neutral-500 uppercase text-xs tracking-widest font-bold">Years Exp</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif font-bold text-orange-500">500+</h4>
                <p className="text-neutral-500 uppercase text-xs tracking-widest font-bold">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Client Love</span>
          <h2 className="text-4xl md:text-6xl font-serif mt-4 mb-16">What they say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            {testimonials.map((t) => (
              <motion.div 
                key={t.id}
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -20 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-10 rounded-3xl"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} className="fill-orange-500 text-orange-500" />)}
                </div>
                <p className="text-xl font-light italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center font-bold text-orange-500">
                    {t.name[0]}
                  </div>
                  <div>
                    <h5 className="font-bold">{t.name}</h5>
                    <p className="text-white/40 text-sm flex items-center gap-1"><MapPin size={12} /> {t.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 relative overflow-hidden bg-orange-500 text-white">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-serif mb-8">Ready to create magic?</h2>
          <p className="text-xl mb-12 text-white/90">Dates fill up fast. Get in touch today to secure your preferred slot in our calendar.</p>
          <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="bg-neutral-900 text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-neutral-800 transition-all shadow-2xl inline-block">
            Book Your Session
          </a>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </section>
    </div>
  );
};

export default Home;
