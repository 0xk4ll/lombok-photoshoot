
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Filter } from 'lucide-react';
import { PortfolioItem, Category } from '../types';

interface PortfolioProps {
  items: PortfolioItem[];
}

const CATEGORIES: Category[] = ['Prewedding', 'Couple', 'Travel', 'Family', 'Drone'];

const Portfolio: React.FC<PortfolioProps> = ({ items }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">Our Portfolio</h1>
          <p className="text-neutral-500 max-w-xl mx-auto mb-10">A curated selection of our favorite moments captured across the archipelago.</p>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            <button 
              onClick={() => setActiveCategory('All')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === 'All' ? 'bg-neutral-900 text-white shadow-lg' : 'bg-white hover:bg-neutral-200 text-neutral-600'}`}
            >
              All
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? 'bg-orange-500 text-white shadow-lg' : 'bg-white hover:bg-neutral-200 text-neutral-600'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="masonry"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="masonry-item relative group cursor-zoom-in overflow-hidden rounded-xl bg-white shadow-sm"
                onClick={() => setSelectedImage(item)}
              >
                <img src={item.url} alt={item.title} className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                  <span className="text-xs uppercase font-bold tracking-widest text-orange-400">{item.category}</span>
                  <h3 className="text-xl font-serif">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="py-24 text-center text-neutral-400">
            <p className="text-xl italic">No images found in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-10 right-10 text-white hover:text-orange-500 transition-colors">
              <X size={40} />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full h-full flex flex-col md:flex-row gap-8 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-2/3 h-full flex items-center justify-center">
                <img src={selectedImage.url} alt={selectedImage.title} className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
              </div>
              <div className="w-full md:w-1/3 text-white">
                <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">{selectedImage.category}</span>
                <h2 className="text-4xl md:text-5xl font-serif mt-2 mb-6">{selectedImage.title}</h2>
                <p className="text-white/60 text-lg font-light leading-relaxed mb-8">{selectedImage.description}</p>
                <a 
                  href={`https://wa.me/6281234567890?text=Hello! I'm interested in a shoot similar to "${selectedImage.title}" in the ${selectedImage.category} category.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-orange-500 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-orange-600 transition-all shadow-xl active:scale-95"
                >
                  Inquire for similar shoot
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
