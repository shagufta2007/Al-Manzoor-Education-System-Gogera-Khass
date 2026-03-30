import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight, Bell, Award, Users } from 'lucide-react';

const newsItems = [
  { id: 1, title: 'Admissions Open for Academic Session 2024-25', date: 'March 15, 2024', category: 'Admissions', img: '/AdmissionsOpenforSession.jpg', excerpt: 'We are pleased to announce that admissions are now open for all grades from Playgroup to Grade 10.' },
  { id: 2, title: 'Annual Sports Day 2024 Highlights', date: 'March 10, 2024', category: 'Events', img: '/AnnualSportsDayHighlights.jpg', excerpt: 'A day filled with energy, competition, and sportsmanship. Congratulations to all the winners!' },
  { id: 3, title: 'New Science Laboratory Inaugurated', date: 'March 05, 2024', category: 'Campus', img: '/Security.jpg', excerpt: 'Our new state-of-the-art science lab is now open for students to explore and experiment.' },
  { id: 4, title: 'Students Excel in Regional Science Fair', date: 'February 28, 2024', category: 'Achievements', img: '/ggg.jpg', excerpt: 'Our students secured the first position in the district-level science exhibition held last week.' },
];

const upcomingEvents = [
  { date: '25', month: 'MAR', title: 'Parent-Teacher Meeting', time: '9:00 AM - 1:00 PM' },
  { date: '02', month: 'APR', title: 'Annual Prize Distribution', time: '10:00 AM - 2:00 PM' },
  { date: '15', month: 'APR', title: 'New Academic Session Begins', time: '8:00 AM' },
];

export default function NewsEvents() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-emerald-950 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            News & Events
          </motion.h1>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto opacity-80">
            Stay updated with the latest happenings, announcements, and upcoming events at Al-Manzoor Education System.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* News Feed */}
            <div className="lg:w-2/3 space-y-12">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-emerald-950">Latest News</h2>
                <div className="h-1 flex-grow mx-8 bg-emerald-50 rounded-full"></div>
              </div>
              {newsItems.map((news, i) => (
                <motion.div
                  key={news.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex flex-col md:flex-row gap-8 bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="md:w-2/5 overflow-hidden">
                    <img src={news.img} alt={news.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                  </div>
                  <div className="md:w-3/5 p-8 flex flex-col justify-center">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full flex items-center">
                        <Tag className="w-3 h-3 mr-1" /> {news.category}
                      </span>
                      <span className="text-gray-400 text-xs flex items-center">
                        <Calendar className="w-3 h-3 mr-1" /> {news.date}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-emerald-950 mb-4 group-hover:text-emerald-600 transition-colors">{news.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">{news.excerpt}</p>
                    <button className="text-emerald-700 font-bold flex items-center hover:text-emerald-900 transition-colors">
                      Read Full Article <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-12">
              {/* Upcoming Events */}
              <div className="bg-emerald-50 p-8 rounded-[2.5rem] border border-emerald-100">
                <h3 className="text-2xl font-bold text-emerald-950 mb-8 flex items-center">
                  <Bell className="w-6 h-6 mr-3 text-emerald-600" /> Upcoming Events
                </h3>
                <div className="space-y-6">
                  {upcomingEvents.map((event, i) => (
                    <div key={i} className="flex items-start space-x-6 group">
                      <div className="shrink-0 w-16 h-16 bg-white rounded-2xl flex flex-col items-center justify-center shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all">
                        <span className="text-2xl font-bold leading-none">{event.date}</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest mt-1">{event.month}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-950 group-hover:text-emerald-600 transition-colors">{event.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">{event.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-10 py-4 rounded-xl bg-emerald-700 text-white font-bold hover:bg-emerald-800 transition-all shadow-lg">
                  View Academic Calendar
                </button>
              </div>

              {/* Quick Stats */}
              <div className="bg-emerald-900 p-8 rounded-[2.5rem] text-white">
                <h3 className="text-xl font-bold mb-6">Recent Achievements</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-emerald-800 rounded-lg flex items-center justify-center text-emerald-400">
                      <Award className="w-5 h-5" />
                    </div>
                    <p className="text-sm">District Science Fair Winners 2024</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-emerald-800 rounded-lg flex items-center justify-center text-emerald-400">
                      <Users className="w-5 h-5" />
                    </div>
                    <p className="text-sm">100% Board Result for 5th Consecutive Year</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
