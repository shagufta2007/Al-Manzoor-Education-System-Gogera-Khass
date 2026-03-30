import { useState, useEffect } from 'react';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Newspaper, 
  Image as ImageIcon, 
  Users, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Plus,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock,
  Terminal
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [admissions, setAdmissions] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [admRes, msgRes] = await Promise.all([
          fetch('/api/admin/admissions', { headers: { 'Authorization': `Bearer ${token}` } }),
          fetch('/api/admin/messages', { headers: { 'Authorization': `Bearer ${token}` } })
        ]);

        if (admRes.status === 401 || msgRes.status === 401) {
          localStorage.removeItem('adminToken');
          navigate('/admin/login');
          return;
        }

        const [admData, msgData] = await Promise.all([admRes.json(), msgRes.json()]);
        setAdmissions(admData);
        setMessages(msgData);
      } catch (error) {
        toast.error('Failed to fetch dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch(`/api/admin/admissions/${id}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      if (res.ok) {
        const updated = await res.json();
        setAdmissions(prev => prev.map(a => a.id === id ? updated : a));
        toast.success(`Application ${status}`);
      }
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const navItems = [
    { name: 'Overview', icon: LayoutDashboard, path: '/admin' },
    { name: 'Admissions', icon: FileText, path: '/admin/admissions' },
    { name: 'News & Events', icon: Newspaper, path: '/admin/news' },
    { name: 'Gallery', icon: ImageIcon, path: '/admin/gallery' },
    { name: 'Messages', icon: MessageSquare, path: '/admin/messages' },
    { name: 'System Console', icon: Terminal, path: '/admin/console' },
    { name: 'Staff & Students', icon: Users, path: '/admin/users' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex pt-20">
      {/* Sidebar */}
      <aside className={`bg-emerald-950 text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight">ADMIN PANEL</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-emerald-800 rounded">
            <LayoutDashboard className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-grow px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center p-3 rounded-xl transition-all ${
                location.pathname === item.path 
                ? 'bg-emerald-700 text-white' 
                : 'text-emerald-100/60 hover:bg-emerald-900 hover:text-white'
              }`}
            >
              <item.icon className="w-6 h-6 shrink-0" />
              {isSidebarOpen && <span className="ml-4 font-medium">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-emerald-900">
          <button
            onClick={handleLogout}
            className="flex items-center w-full p-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
          >
            <LogOut className="w-6 h-6 shrink-0" />
            {isSidebarOpen && <span className="ml-4 font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 overflow-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-emerald-950">
              {navItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
            </h1>
            <p className="text-gray-500 text-sm">Welcome back, Administrator</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 rounded-full bg-white border border-gray-200 outline-none focus:border-emerald-500 transition-all text-sm"
              />
            </div>
            <button className="p-2 bg-white rounded-full border border-gray-200 relative hover:bg-gray-50 transition-all">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center text-white font-bold">
              AD
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Overview admissions={admissions} messages={messages} />} />
          <Route path="/admissions" element={<AdmissionsList admissions={admissions} onUpdateStatus={handleStatusUpdate} />} />
          <Route path="/messages" element={<MessagesList messages={messages} />} />
          <Route path="/console" element={<SystemConsole />} />
          <Route path="*" element={<div className="bg-white p-12 rounded-3xl text-center text-gray-400">Section coming soon...</div>} />
        </Routes>
      </main>
    </div>
  );
}

function SystemConsole() {
  const [logs, setLogs] = useState([
    { time: new Date().toLocaleTimeString(), type: 'INFO', message: 'System initialized successfully.' },
    { time: new Date().toLocaleTimeString(), type: 'AUTH', message: 'Admin login detected from IP 192.168.1.1' },
    { time: new Date().toLocaleTimeString(), type: 'DB', message: 'SQLite database connected: school.db' },
    { time: new Date().toLocaleTimeString(), type: 'API', message: 'GET /api/admin/admissions - 200 OK' },
  ]);

  return (
    <div className="bg-emerald-950 rounded-3xl shadow-2xl overflow-hidden border border-emerald-800 font-mono">
      <div className="p-4 bg-emerald-900 flex items-center justify-between border-b border-emerald-800">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-emerald-400 text-xs font-bold">SYSTEM CONSOLE</span>
        </div>
        <div className="text-emerald-500 text-[10px]">v1.0.4-stable</div>
      </div>
      <div className="p-6 h-[500px] overflow-y-auto space-y-2 text-sm">
        {logs.map((log, i) => (
          <div key={i} className="flex space-x-4">
            <span className="text-emerald-700">[{log.time}]</span>
            <span className={`font-bold ${
              log.type === 'INFO' ? 'text-blue-400' : 
              log.type === 'AUTH' ? 'text-purple-400' : 
              log.type === 'DB' ? 'text-yellow-400' : 'text-emerald-400'
            }`}>
              {log.type}
            </span>
            <span className="text-emerald-100/80">{log.message}</span>
          </div>
        ))}
        <div className="flex items-center text-emerald-400">
          <span className="mr-2">admin@almanzoor:~$</span>
          <span className="w-2 h-5 bg-emerald-400 animate-pulse"></span>
        </div>
      </div>
    </div>
  );
}

function Overview({ admissions, messages }: { admissions: any[], messages: any[] }) {
  const stats = [
    { label: 'Total Admissions', value: admissions.length.toString(), icon: FileText, color: 'bg-blue-500', trend: 'All time' },
    { label: 'New Messages', value: messages.length.toString(), icon: MessageSquare, color: 'bg-emerald-500', trend: 'Recent' },
    { label: 'Active Students', value: '1,240', icon: Users, color: 'bg-purple-500', trend: '+5% growth' },
    { label: 'Upcoming Events', value: '3', icon: Calendar, color: 'bg-orange-500', trend: 'Next: Parent Meeting' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl ${stat.color} text-white`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
            <div className="text-2xl font-bold text-emerald-950 mt-1">{stat.value}</div>
            <p className="text-xs text-emerald-600 mt-2 font-medium">{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-emerald-950">Recent Admissions</h3>
            <Link to="/admin/admissions" className="text-emerald-600 text-sm font-bold hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {admissions.slice(0, 5).map((adm) => (
              <div key={adm.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-all">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                    {adm.studentName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-emerald-950">{adm.studentName}</h4>
                    <p className="text-xs text-gray-500">{adm.gradeApplyingFor} • {new Date(adm.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase ${
                  adm.status === 'accepted' ? 'bg-green-100 text-green-700' : 
                  adm.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {adm.status}
                </span>
              </div>
            ))}
            {admissions.length === 0 && <p className="text-center text-gray-400 py-8">No admissions yet</p>}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-emerald-950">Recent Messages</h3>
            <Link to="/admin/messages" className="text-emerald-600 text-sm font-bold hover:underline">View All</Link>
          </div>
          <div className="space-y-6">
            {messages.slice(0, 5).map((msg) => (
              <div key={msg.id} className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-emerald-950 font-medium">{msg.subject}</p>
                  <p className="text-xs text-gray-400">from {msg.name} • {new Date(msg.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {messages.length === 0 && <p className="text-center text-gray-400 py-8">No messages yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdmissionsList({ admissions, onUpdateStatus }: { admissions: any[], onUpdateStatus: (id: string, status: string) => void }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-bold text-emerald-950">Admission Applications</h3>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-bold">Filter</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-bold">Student Name</th>
              <th className="px-6 py-4 font-bold">Father Name</th>
              <th className="px-6 py-4 font-bold">Grade</th>
              <th className="px-6 py-4 font-bold">Date</th>
              <th className="px-6 py-4 font-bold">Status</th>
              <th className="px-6 py-4 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {admissions.map((adm) => (
              <tr key={adm.id} className="hover:bg-gray-50 transition-all">
                <td className="px-6 py-4">
                  <div className="font-bold text-emerald-950">{adm.studentName}</div>
                  <div className="text-xs text-gray-400">{adm.contactNumber}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{adm.fatherName}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{adm.gradeApplyingFor}</td>
                <td className="px-6 py-4 text-sm text-gray-400">{new Date(adm.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                    adm.status === 'accepted' ? 'bg-green-100 text-green-700' : 
                    adm.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {adm.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => onUpdateStatus(adm.id, 'accepted')}
                      className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" 
                      title="Approve"
                    >
                      <CheckCircle className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(adm.id, 'rejected')}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all" 
                      title="Reject"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MessagesList({ messages }: { messages: any[] }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="font-bold text-emerald-950">Contact Messages</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-bold">Sender</th>
              <th className="px-6 py-4 font-bold">Subject</th>
              <th className="px-6 py-4 font-bold">Message</th>
              <th className="px-6 py-4 font-bold">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {messages.map((msg) => (
              <tr key={msg.id} className="hover:bg-gray-50 transition-all">
                <td className="px-6 py-4">
                  <div className="font-bold text-emerald-950">{msg.name}</div>
                  <div className="text-xs text-gray-400">{msg.email}</div>
                </td>
                <td className="px-6 py-4 text-sm text-emerald-950 font-medium">{msg.subject}</td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{msg.message}</td>
                <td className="px-6 py-4 text-sm text-gray-400">{new Date(msg.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
