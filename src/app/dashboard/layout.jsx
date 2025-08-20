'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  X,
  Home,
  BookOpen,
  Focus,
  Map,
  Users,
  User,
  Zap,
  Coins,
  TreePine,
  Bell,
  LogOut,
  Calendar,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import { backendApi } from '@/lib/constant';
import { useUserStore } from '@/store/useUserStore';

const dummyData = {
  user: {
    name: 'Sewanta',
    streak: 5,
    tokens: 120,
    level: 3,
  },
};

const navigationItems = [
  { id: 'home', icon: Home, label: 'Dashboard', color: 'text-green-600' },
  { id: 'meetup', icon: Calendar, label: 'Meetups', color: 'text-indigo-600' },
  {
    id: 'journals',
    icon: BookOpen,
    label: 'Journal & Mood',
    color: 'text-pink-600',
  },
  {
    id: 'focus',
    icon: Focus,
    label: 'Focus & Goals',
    color: 'text-orange-600',
  },
  { id: 'map', icon: Map, label: 'Explore Offline', color: 'text-blue-600' },
  {
    id: 'community',
    icon: Users,
    label: 'Community',
    color: 'text-purple-600',
  },
  { id: 'profile', icon: User, label: 'Profile', color: 'text-yellow-600' },
];

export default function SankalpaNepalLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { setToken, token, user, setIsLoggedIn, isLoggedIn } = useUserStore();
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [totalTokens, setTotalTokens] = useState(0);
  const [loading, setLoading] = useState(true); // <-- Important

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    console.log(user);

    document.addEventListener('mousedown', handleClickOutside);

    const fetchToken = async () => {
      try {
        const res = await axios.get(`${backendApi}/tokens/getToken`, {
          withCredentials: true,
        });
        console.log(res.data);
        if (res.data.success) {
          console.log(res.data);
          console.log(res.data.totalTokens);
          setToken(res.data.totalTokens);
          setTotalTokens(res.data.totalTokens);
        }
      } catch (error) {
        console.error('Failed to fetch token:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchToken();

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.push('/login');
    }
  }, [loading, isLoggedIn, router]);

  console.log(totalTokens);

  // Don't render anything while loading or redirecting
  // if (loading || !isLoggedIn) {
  //   return null;
  // }
  // const router = useRouter();
  // const pathname = usePathname();
  // const { setToken, user, setIsLoggedIn, isLoggedIn } = useUserStore();
  // const [activeTab, setActiveTab] = useState('home');
  // const [sidebarOpen, setSidebarOpen] = useState(false);
  // const [dropdownOpen, setDropdownOpen] = useState(false);
  // const dropdownRef = useRef(null);
  // const [totalTokens, setTotalTokens] = useState(0);
  // const [loading, setLoading] = useState(true);

  // // Close dropdown on outside click
  // useEffect(() => {
  //   // Close dropdown on outside click
  //   function handleClickOutside(event) {
  //     if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
  //       setDropdownOpen(false);
  //     }
  //   }

  //   document.addEventListener('mousedown', handleClickOutside);

  //   // ✅ Fetch token data from backend
  //   const fetchToken = async () => {
  //     try {
  //       const res = await axios.get(`${backendApi}/tokens/getToken`, {
  //         withCredentials: true,
  //       });

  //       if (res.data.success) {
  //         setToken(res.data.totalTokens);
  //         setTotalTokens(res.data.totalTokens);
  //       }
  //     } catch (error) {
  //       console.error('Failed to fetch token:', error);
  //     }
  //   };

  //   fetchToken();

  //   // Cleanup
  //   return () => {
  //     document.removeEventListener('mousedown', handleClickOutside);
  //   };
  // }, [totalTokens]);

  // useEffect(() => {
  //   if (!loading && !isLoggedIn) {
  //     router.push('/login');
  //   }
  // }, [loading, isLoggedIn, router]);

  // // Don't render anything while loading or redirecting
  // if (loading || !isLoggedIn) {
  //   return null;
  // }

  return (
    <div className="h-screen overflow-hidden">
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center">
          {navigationItems.map(({ id, icon: Icon, label }) => {
            const isActive = pathname === `/dashboard/${id}`;

            return (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  router.push(`/dashboard/${id}`);
                }}
                className={`flex flex-col items-center p-2 rounded-lg transition-all ${
                  isActive
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-500 hover:text-green-500'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs mt-1">{label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                <TreePine className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-gray-800">
                  Sankalpa Nepal
                </h1>
                <p className="text-sm text-gray-600 hidden sm:block">
                  Digital Detox & Mindful Living
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Zap className="text-yellow-500" size={16} />
                <span className="font-medium">
                  {user?.streak?.currentStreak} day streak
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Coins className="text-yellow-600" size={16} />
                <span className="font-medium">{token} tokens</span>
              </div>
            </div>

            <Button
              variant="outline"
              size="xs"
              className="cursor-pointer hidden sm:flex rounded-full p-2"
            >
              <Bell size={16} />
            </Button>

            {/* Avatar and Dropdown */}
            <div ref={dropdownRef} className="relative">
              <div
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold cursor-pointer"
              >
                {user?.firstName.charAt(0)}
              </div>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg border rounded-md z-50">
                  <button
                    onClick={async () => {
                      try {
                        await axios.get(`${backendApi}/auth/logout`, {
                          withCredentials: true,
                        });
                        localStorage.clear();
                        setIsLoggedIn(false);
                        router.push('/login');
                      } catch (error) {
                        console.error('Logout failed:', error);
                      }
                    }}
                    className="w-full flex gap-2 text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-800"
                  >
                    <LogOut size={16} className="mr-2 text-red-500" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="pt-[72px] flex h-[calc(100vh)] overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`fixed pt-2 lg:static top-[72px] left-0 w-64 h-[calc(100vh-72px)] bg-white border-r border-gray-200 z-30 transform transition-transform duration-300 ease-in-out ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0`}
        >
          <div className="p-4 border-b border-gray-200 lg:hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                  <TreePine className="text-white" size={20} />
                </div>
                <span className="font-bold text-gray-800">Sankalpa Nepal</span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <nav className="p-4 space-y-2">
            {navigationItems.map(({ id, icon: Icon, label, color }) => (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  router.push(`/dashboard/${id}`);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                  activeTab === id
                    ? `bg-green-50 ${color} border border-green-200`
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={20} className={activeTab === id ? color : ''} />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 px-6 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
