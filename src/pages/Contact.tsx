import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Youtube, Instagram, MessageCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'react-hot-toast';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  subject: z.string().min(5, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to send message');

      toast.success('Message sent successfully! We will get back to you soon.');
      reset();
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-emerald-950 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Get In Touch
          </motion.h1>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto opacity-80">
            Have questions? We're here to help. Reach out to us via any of the channels below.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: 'Visit Us', content: 'Googera Khass, Pakistan', color: 'bg-blue-50 text-blue-600' },
              { icon: Phone, title: 'Call Us', content: '+92 301 7360657', color: 'bg-emerald-50 text-emerald-600' },
              { icon: Mail, title: 'Email Us', content: 'info@almanzoor.edu.pk', color: 'bg-purple-50 text-purple-600' },
              { icon: Clock, title: 'Office Hours', content: 'Mon - Sat: 8:00 AM - 2:00 PM', color: 'bg-orange-50 text-orange-600' }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl border border-gray-100 shadow-sm text-center"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 ${item.color}`}>
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-emerald-950 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map and Form Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Form */}
            <div className="lg:w-1/2">
              <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100">
                <h2 className="text-3xl font-bold text-emerald-950 mb-8">Send a Message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-emerald-950">Full Name</label>
                      <input
                        {...register('name')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                        placeholder="Your name"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-emerald-950">Email Address</label>
                      <input
                        {...register('email')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                        placeholder="Your email"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-emerald-950">Subject</label>
                    <input
                      {...register('subject')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      placeholder="Message subject"
                    />
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-emerald-950">Message</label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      placeholder="How can we help you?"
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-700 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-800 transition-all shadow-lg disabled:opacity-50 flex items-center justify-center"
                  >
                    {isSubmitting ? 'Sending...' : <><Send className="w-5 h-5 mr-2" /> Send Message</>}
                  </button>
                </form>
              </div>
            </div>

            {/* Map and Socials */}
            <div className="lg:w-1/2 space-y-8">
              <div className="h-[400px] rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white">
                {/* Google Map Placeholder */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3419.660143891444!2d73.4947!3d31.0012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDAwJzA0LjMiTiA3M8KwMjknNDAuOSJF!5e0!3m2!1sen!2spk!4v1620000000000!5m2!1sen!2spk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="School Location"
                ></iframe>
              </div>
              <div className="bg-emerald-900 p-8 rounded-[2.5rem] text-white">
                <h3 className="text-2xl font-bold mb-6">Connect With Us</h3>
                <div className="flex flex-wrap gap-4">
                  <a href="https://wa.me/923017360657" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 bg-green-500 px-6 py-3 rounded-xl hover:bg-green-600 transition-all">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-bold">WhatsApp</span>
                  </a>
                  <a href="https://web.facebook.com/profile.php?id=61578880702531" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition-all">
                    <Facebook className="w-5 h-5" />
                    <span className="font-bold">Facebook</span>
                  </a>
                  <a href="https://www.youtube.com/@AlManzoorEducationSystem" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 bg-red-600 px-6 py-3 rounded-xl hover:bg-red-700 transition-all">
                    <Youtube className="w-5 h-5" />
                    <span className="font-bold">YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
