import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'react-hot-toast';
import { FileText, Calendar, User, MapPin, Phone, Mail, Info, HelpCircle } from 'lucide-react';

const admissionSchema = z.object({
  studentName: z.string().min(2, 'Student name is required'),
  fatherName: z.string().min(2, 'Father name is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.string().min(1, 'Gender is required'),
  previousSchool: z.string().optional(),
  gradeApplyingFor: z.string().min(1, 'Grade is required'),
  contactNumber: z.string().min(10, 'Valid contact number is required'),
  address: z.string().min(10, 'Complete address is required'),
});

type AdmissionFormData = z.infer<typeof admissionSchema>;

export default function Admissions() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<AdmissionFormData>({
    resolver: zodResolver(admissionSchema),
  });

  const onSubmit = async (data: AdmissionFormData) => {
    try {
      const response = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to submit');

      toast.success('Admission application submitted successfully!');
      reset();
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-emerald-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Admissions Open 2024-25
          </motion.h1>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto opacity-80">
            Join a community of learners and leaders. Start your journey with Al-Manzoor Education System today.
          </p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">How to Join</span>
            <h2 className="text-3xl md:text-5xl font-bold text-emerald-950 mt-4">Admission Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Inquiry', desc: 'Visit the school or submit an online inquiry form.' },
              { step: '02', title: 'Application', desc: 'Fill out the admission form with required documents.' },
              { step: '03', title: 'Assessment', desc: 'Student will undergo a basic assessment/interview.' },
              { step: '04', title: 'Admission', desc: 'Complete the fee formalities and join the family.' }
            ].map((item, i) => (
              <div key={i} className="relative p-8 rounded-3xl bg-emerald-50 border border-emerald-100 text-center group hover:bg-emerald-600 hover:text-white transition-all duration-500">
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold group-hover:bg-white group-hover:text-emerald-600 transition-all">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold mb-4 mt-2">{item.title}</h3>
                <p className="opacity-80 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Form Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Form Info */}
            <div className="lg:w-1/3 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-emerald-950 mb-6">Apply Online</h2>
                <p className="text-gray-600">Please fill out the form carefully. Our admissions team will contact you within 48 hours of submission.</p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 shrink-0">
                    <Info className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950">Required Documents</h4>
                    <p className="text-sm text-gray-500">Birth Certificate, 4 Passport size photos, Previous School Leaving Certificate.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950">Important Dates</h4>
                    <p className="text-sm text-gray-500">Last date for early bird admission: April 30, 2024.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 shrink-0">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-950">Need Help?</h4>
                    <p className="text-sm text-gray-500">Call us at +92 333 7044053 for any assistance.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actual Form */}
            <div className="lg:w-2/3">
              <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100">
                <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-emerald-950 flex items-center">
                      <User className="w-4 h-4 mr-2" /> Student Full Name
                    </label>
                    <input
                      {...register('studentName')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      placeholder="Enter student name"
                    />
                    {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-emerald-950 flex items-center">
                      <User className="w-4 h-4 mr-2" /> Father/Guardian Name
                    </label>
                    <input
                      {...register('fatherName')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      placeholder="Enter father name"
                    />
                    {errors.fatherName && <p className="text-red-500 text-xs mt-1">{errors.fatherName.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-emerald-950 flex items-center">
                      <Calendar className="w-4 h-4 mr-2" /> Date of Birth
                    </label>
                    <input
                      type="date"
                      {...register('dateOfBirth')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    />
                    {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-emerald-950 flex items-center">
                      Gender
                    </label>
                    <select
                      {...register('gender')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                    {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-emerald-950 flex items-center">
                      Grade Applying For
                    </label>
                    <select
                      {...register('gradeApplyingFor')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    >
                      <option value="">Select Grade</option>
                      {['Playgroup', 'Nursery', 'Prep', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'].map(grade => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                    </select>
                    {errors.gradeApplyingFor && <p className="text-red-500 text-xs mt-1">{errors.gradeApplyingFor.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-emerald-950 flex items-center">
                      <Phone className="w-4 h-4 mr-2" /> Contact Number
                    </label>
                    <input
                      {...register('contactNumber')}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      placeholder="+92 XXX XXXXXXX"
                    />
                    {errors.contactNumber && <p className="text-red-500 text-xs mt-1">{errors.contactNumber.message}</p>}
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-emerald-950 flex items-center">
                      <MapPin className="w-4 h-4 mr-2" /> Residential Address
                    </label>
                    <textarea
                      {...register('address')}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      placeholder="Enter complete address"
                    ></textarea>
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
                  </div>

                  <div className="md:col-span-2 pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-emerald-700 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-800 transition-all shadow-lg disabled:opacity-50 flex items-center justify-center"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Admission Application'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-emerald-950">Fee Structure</h2>
            <p className="text-gray-500 mt-4">Transparent and affordable education for all.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { level: 'Pre-School', fee: 'Contact Us', features: ['Activity Based Learning', 'Play Area Access', 'Digital Literacy Intro'] },
              { level: 'Primary School', fee: 'Contact Us', features: ['Core Subjects', 'Science Lab Access', 'Sports Activities'] },
              // { level: 'High School', fee: 'Contact Us', features: ['Board Exam Prep', 'Advanced Labs', 'Career Counseling'] }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all text-center">
                <h3 className="text-2xl font-bold text-emerald-950 mb-4">{item.level}</h3>
                <div className="text-3xl font-bold text-emerald-600 mb-8">{item.fee}</div>
                <ul className="space-y-4 mb-8">
                  {item.features.map((f, j) => (
                    <li key={j} className="text-gray-600 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2" /> {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-xl border-2 border-emerald-700 text-emerald-700 font-bold hover:bg-emerald-700 hover:text-white transition-all">
                  Download Prospectus
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function CheckCircle2({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
