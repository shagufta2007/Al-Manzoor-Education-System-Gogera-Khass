import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function PrincipalMessage() {
  return (
    <section className="py-24 bg-emerald-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl flex flex-col lg:flex-row">
          <div className="lg:w-2/5 relative min-h-[400px]">
            <img
              src="/chand.jpg"
              alt="Principal"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 to-transparent lg:hidden"></div>
            <div className="absolute bottom-8 left-8 text-white lg:hidden">
              <h3 className="text-2xl font-bold">Prof. Manzoor Ahmed</h3>
              <p className="text-emerald-300 font-medium">Principal & Founder</p>
            </div>
          </div>
          <div className="lg:w-3/5 p-8 md:p-16 relative">
            <Quote className="absolute top-10 right-10 w-24 h-24 text-emerald-100 -z-0" />
            <div className="relative z-10">
              <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Message from the Principal</span>
              <h2 className="text-3xl md:text-4xl font-bold text-emerald-950 mt-4 mb-8">
                Leading with Vision, <br />Inspiring with Action.
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed italic">
                <p>
                  "At Al-Manzoor Education System, we believe that every child is a unique individual with the potential to achieve greatness. Our mission is to provide an environment where students can discover their passions, develop their talents, and grow into responsible global citizens."
                </p>
                <p>
                  "We are committed to academic excellence, but we also place a strong emphasis on character building and moral values. Our dedicated faculty works tirelessly to ensure that our students are not just well-educated, but also well-rounded individuals ready to face the challenges of the 21st century."
                </p>
              </div>
              <div className="mt-12 hidden lg:block">
                <h3 className="text-xl font-bold text-emerald-950">Prof. Manzoor Ahmed</h3>
                <p className="text-emerald-600 font-medium">Principal & Founder</p>
                <div className="mt-4 w-24 h-1 bg-emerald-600 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
