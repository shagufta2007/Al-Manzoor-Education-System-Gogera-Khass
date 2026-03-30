import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import Intro from '../components/sections/Intro';
import PrincipalMessage from '../components/sections/PrincipalMessage';
import Programs from '../components/sections/Programs';
import { Award, ShieldCheck, Zap, Globe, Heart, Lightbulb, CheckCircle2 } from 'lucide-react';

const features = [
  { icon: ShieldCheck, title: 'Safe Environment', desc: 'CCTV monitored campus with dedicated security staff.' },
  { icon: Zap, title: 'Modern Labs', desc: 'Fully equipped science and computer laboratories.' },
  { icon: Globe, title: 'Global Standards', desc: 'Curriculum designed to meet international educational benchmarks.' },
  { icon: Heart, title: 'Value Based', desc: 'Strong emphasis on moral values and character development.' },
  { icon: Lightbulb, title: 'Innovative Teaching', desc: 'Interactive learning methods using digital tools.' },
  { icon: Award, title: 'Proven Success', desc: 'Consistently high results in board examinations.' },
  
];


export default function Home() {
  return (
    <div className="pt-0">
      <Hero />
      <Stats />
      <Intro />
      <PrincipalMessage />
      <Programs />

      {/* Why Choose Us */}
      <section className="py-24 bg-emerald-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-[120px] opacity-20 -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800 rounded-full blur-[120px] opacity-20 -ml-48 -mb-48"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Why Choose Al-Manzoor</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4">The Best Choice for Your Child</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex space-x-6"
              >
                <div className="shrink-0 w-14 h-14 bg-emerald-800 rounded-2xl flex items-center justify-center text-emerald-400">
                  <feature.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-emerald-100/70 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our Achievements</span>
              <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4 mb-8">Celebrating Excellence in Every Field</h2>
              <p className="text-gray-600 text-lg mb-8">
                Our students consistently shine in academics, sports, and co-curricular activities. We take pride in their hard work and the dedication of our teachers.
              </p>
              <div className="space-y-6">
                {[
                  { year: '2024', title: 'Top Position in District Science Fair' },
                  { year: '2023', title: '100% Result in Matric Board Exams' },
                  { year: '2023', title: 'Regional Cricket Championship Winners' },
                  { year: '2022', title: 'Best School Award - Googera Region' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                    <span className="text-emerald-700 font-bold text-xl">{item.year}</span>
                    <div className="w-px h-8 bg-emerald-200"></div>
                    <span className="text-emerald-900 font-medium">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="/1.jpg" alt="Achievement 1" className="rounded-3xl shadow-lg w-full h-100" referrerPolicy="no-referrer" />
                <img src="/2.jpg" alt="Achievement 2" className="rounded-3xl shadow-lg w-full h-100" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-4 pt-12">
                <img src="/3.jpg" alt="Achievement 3" className="rounded-3xl shadow-lg w-full h-100" referrerPolicy="no-referrer" />
                <img src="/4.jpg" alt="Achievement 4" className="rounded-3xl shadow-lg w-full h-100" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">World-Class Facilities</span>
              <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4">Modern Infrastructure</h2>
            </div>
            <button className="hidden md:block text-emerald-700 font-bold hover:text-emerald-900">View All Facilities →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Smart Classrooms', img: '/campuss2.jpg' },
              { title: 'Science Labs', img: '/ScienceLabs.jpg' },
              { title: 'Digital Library', img: '/DigitalLibrary.jpg' },
              { title: 'Sports Complex', img: '/eb1391c8-b7ee-4b45-bb33-bbd27efb2107.jpg' }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="relative group rounded-3xl overflow-hidden shadow-md aspect-[4/5]"
              >
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white font-bold text-xl">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4">What Parents Say</h2>
          </div>
          <div className="flex space-x-8 animate-scroll">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="shrink-0 w-[400px] p-8 rounded-[2rem] bg-emerald-50 border border-emerald-100">
                <div className="flex items-center space-x-4 mb-6">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Parent" className="w-14 h-14 rounded-full border-2 border-emerald-200" />
                  <div>
                    <h4 className="font-bold text-emerald-950">Parent Name {i}</h4>
                    <p className="text-emerald-600 text-sm">Parent of Grade {i+2} Student</p>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">
                  "The quality of education and the personal attention given to each student at Al-Manzoor is truly exceptional. My child has grown so much in confidence and knowledge."
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Latest Updates</span>
            <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4">News & Announcements</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
  { 
    date: 'March 15, 2025', 
    title: 'Admissions Open for Session 2025-26', 
    category: 'Admission',
    image: "/AdmissionsOpenforSession.jpg"
  },
  { 
    date: 'March 10, 2025', 
    title: 'Annual Sports Day Highlights', 
    category: 'Events',
    image: "/AnnualSportsDayHighlights.jpg"
  },
  { 
    date: 'March 05, 2025', 
    title: 'New Science Lab Inauguration', 
    category: 'Campus',
    image: "/NewScienceLabInauguration.jpg"
  }
].map((news, i) => (

              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                <div className="h-56 overflow-hidden">
                  <img 
  src={news.image} 
  alt={news.title} 
  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
/>  </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">{news.category}</span>
                    <span className="text-gray-400 text-xs">{news.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-emerald-950 mb-4 group-hover:text-emerald-600 transition-colors">{news.title}</h3>
                  <button className="text-emerald-700 font-bold text-sm">Read More →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Fee Preview */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Affordable Excellence</span>
            <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4 mb-6">Fee Structure Overview</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We provide high-quality education with a transparent and competitive fee structure tailored for our community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { level: 'Pre-School', fee: '2,500', features: ['Play-based learning', 'Modern activity room', 'Basic stationery included'] },
              { level: 'Primary School', fee: '3,500', features: ['Core subjects', 'Computer lab access', 'Sports & arts activities'] },
              { level: 'High School', fee: '4,500', features: ['Science lab access', 'Board exam prep', 'Career counseling'] },
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100 hover:border-emerald-500 transition-all group"
              >
                <h3 className="text-xl font-bold text-emerald-950 mb-4">{plan.level}</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-sm font-bold text-gray-500 mr-1">PKR</span>
                  <span className="text-4xl font-bold text-emerald-700">{plan.fee}</span>
                  <span className="text-sm text-gray-500 ml-1">/ month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/admissions" className="block text-center py-4 rounded-xl bg-white border border-emerald-700 text-emerald-700 font-bold hover:bg-emerald-700 hover:text-white transition-all">
                  Apply Now
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-emerald-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to Join Our Community?</h2>
          <p className="text-emerald-50 text-lg mb-12 opacity-90">
            Take the first step towards a bright future for your child. Admissions are now open for the upcoming academic session.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/admissions" className="bg-white text-emerald-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-50 transition-all shadow-2xl">
              Apply Online Now
            </Link>
            <Link to="/contact" className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-emerald-700 transition-all">
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
