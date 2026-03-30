import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Youtube, Instagram, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-emerald-950 text-emerald-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* School Info */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
            <img src="/bg009966.png" alt="" className="rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white text-xl leading-tight uppercase tracking-tighter">Al-Manzoor</span>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-[0.2em] uppercase">Education System</span>
            </div>
          </div>
          <p className="text-emerald-200/80 text-sm leading-relaxed">
            Empowering minds and building futures since our inception. Al-Manzoor Education System is dedicated to providing quality education in a nurturing environment.
          </p>
          <div className="flex space-x-4">
            <a href="https://web.facebook.com/profile.php?id=61578880702531" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-600 transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://www.youtube.com/@AlManzoorEducationSystem" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-600 transition-all">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/alman_zoorr4h/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-600 transition-all">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-emerald-700 pb-2 inline-block">Quick Links</h3>
          <ul className="space-y-3">
            {['About Us', 'Academics', 'Admissions', 'Facilities', 'Gallery', 'News & Events', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={`/${item.toLowerCase().replace(' & ', '')}`} className="text-emerald-200/80 hover:text-white flex items-center group transition-all">
                  <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Academics */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-emerald-700 pb-2 inline-block">Our Programs</h3>
          <ul className="space-y-3">
            {['Pre-School', 'Primary School', 'Middle School', 'High School', 'Digital Literacy', 'Science Labs', 'Sports Academy'].map((item) => (
              <li key={item} className="text-emerald-200/80 hover:text-white cursor-pointer transition-all">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-emerald-700 pb-2 inline-block">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
              <span className="text-emerald-200/80 text-sm">Googera Khass, Pakistan</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
              <a href="tel:+923017360657" className="text-emerald-200/80 hover:text-white text-sm">+92 301 7360657</a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
              <a href="mailto:info@almanzoor.edu.pk" className="text-emerald-200/80 hover:text-white text-sm">info@almanzoor.edu.pk</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-emerald-900 flex flex-col md:flex-row justify-between items-center text-sm text-emerald-400">
        <p>© {currentYear} Al-Manzoor Education System. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
