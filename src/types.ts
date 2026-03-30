export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  image?: string;
  category: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  image?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  type: 'image' | 'video';
  category: string;
}

export interface AdmissionForm {
  id: string;
  studentName: string;
  fatherName: string;
  dateOfBirth: string;
  gender: string;
  previousSchool?: string;
  gradeApplyingFor: string;
  contactNumber: string;
  address: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar?: string;
}

export interface Teacher {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  experience: string;
  image?: string;
  subjects: string[];
}
