import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Video, X, Play } from 'lucide-react';

const categories = ['All', 'Events', 'Sports', 'Campus', 'Activities'];

const galleryItems = [
  { id: 1, type: 'image', category: 'Events', url: '/AnnualSportsDayHighlights.jpg', title: 'Annual Day 2023' },
  // { id: 2, type: 'image', category: 'Sports', url: 'https://picsum.photos/seed/gal2/800/600', title: 'Cricket Tournament' },
  { id: 3, type: 'image', category: 'Campus', url: '/ScienceLabss.jpg', title: 'Science Lab' },
  { id: 4, type: 'image', category: 'Activities', url: '/public/ArtClass.jpg', title: 'Art Class' },
  { id: 5, type: 'image', category: 'Events', url: '/2.jpg', title: 'Prize Distribution' },
  { id: 6, type: 'image', category: 'Sports', url: '/SportsGrounds.jpg', title: 'Football Match' },
  { id: 7, type: 'image', category: 'Campus', url: '/ComputerLab.jpg', title: 'Computer Lab' },
  { id: 8, type: 'image', category: 'Activities', url: '/MusicSession.jpg', title: 'Music Session' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-emerald-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            School Gallery
          </motion.h1>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto opacity-80">
            Capturing the vibrant moments, achievements, and daily life at Al-Manzoor Education System.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-12 bg-white sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-emerald-700 text-white shadow-lg scale-105' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode='popLayout'>
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedItem(item)}
                  className="relative group cursor-pointer rounded-3xl overflow-hidden shadow-md aspect-square"
                >
                  <img src={item.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-emerald-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-900">
                      {item.type === 'video' ? <Play className="w-6 h-6 fill-current" /> : <ImageIcon className="w-6 h-6" />}
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-emerald-950/80 to-transparent text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">{item.category}</p>
                    <h4 className="font-bold">{item.title}</h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
          >
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-8 right-8 text-white hover:text-emerald-400 transition-colors"
            >
              <X className="w-10 h-10" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-5xl w-full aspect-video rounded-3xl overflow-hidden shadow-2xl relative"
            >
              <img src={selectedItem.url} alt={selectedItem.title} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="text-emerald-400 font-bold uppercase tracking-widest text-sm mb-2">{selectedItem.category}</p>
                <h3 className="text-3xl font-bold">{selectedItem.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
