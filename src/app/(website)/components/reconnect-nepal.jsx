'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Heart,
  Focus,
  Mountain,
  Users,
  TreePine,
  Clock,
  Globe,
  Smartphone,
  Sun,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50">
      {/* Header */}
      <header className="sticky top-0 z-50  px-4 lg:px-6 h-16 flex items-center backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
          <TreePine className="h-6 w-6 text-green-600" />
          <span className="font-bold text-xl text-green-800">
            Sankalpa Nepal
          </span>
        </Link>
        <nav className="ml-auto flex gap-4">
          <Button
            variant="ghost"
            onClick={() => router.push('/login')}
            className="text-green-700 border border-green-600 hover:bg-green-600 hover:text-white cursor-pointer hover:pb-2.5"
          >
            Login
          </Button>
          <Button
            variant="ghost"
            onClick={() => router.push('/register')}
            className=" text-white hover:text-green-700 border border-green-600 bg-green-600 cursor-pointer hover:pb-2.5"
          >
            Register
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src={'/placeholder.jpg'}
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="mb-10">
            <Badge className="mb-4 bg-green-100 text-green-800 border-green-400 hover:bg-green-100">
              Digital Wellness for Nepali Youth
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-green-900 mb-6 leading-tight">
              From screen-scrolling to soul-growing
            </h1>
            <p className="text-xl text-green-700 mb-8 font-medium">
              Sankalpa Nepal
            </p>
            <p className="text-lg text-green-600 mb-10 max-w-2xl mx-auto">
              Join thousands of Nepali youth on a journey to mindful technology
              use, deeper connections, and authentic living.
            </p>
          </div>
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 cursor-pointer text-white px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => router.push('/register')}
          >
            Start Detox Journey
          </Button>
        </div>
      </section>

      {/* Digital Balance Scale */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-green-900 mb-12">
            Find Your Digital Balance
          </h2>
          <Card
            className="border-green-100 shadow-xl rounded-3xl bg-gradient-to-br from-white to-green-100"
            data-aos="zoom-in"
            data-aos-duration="2000"
          >
            <CardContent className="p-8">
              <div className="relative">
                {/* Balance Scale Visual */}
                <div className="flex items-center justify-center mb-8">
                  <div className="relative w-80 h-40">
                    {/* Scale Base */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-20 bg-gray-400 rounded-full"></div>
                    {/* Scale Arms */}
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-72 h-1 bg-gray-400 rounded-full rotate-12"></div>

                    {/* Left Side - Digital */}
                    <div className="absolute top-0 left-8 transform -translate-x-1/2">
                      <div className="w-24 h-16 bg-red-100 border-2 border-red-300 rounded-lg flex items-center justify-center mb-2">
                        <Smartphone className="h-8 w-8 text-red-600" />
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-600">
                          8.5h
                        </div>
                        <div className="text-sm text-red-500">Screen Time</div>
                      </div>
                    </div>

                    {/* Right Side - Real Life */}
                    <div className="absolute top-4 right-8 transform translate-x-1/2">
                      <div className="w-24 h-16 bg-green-100 border-2 border-green-300 rounded-lg flex items-center justify-center mb-2">
                        <Sun className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          2.5h
                        </div>
                        <div className="text-sm text-green-500">Real Life</div>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-lg text-gray-600 mb-6">
                  Your digital life is outweighing your real life
                </p>
                <Button
                  className="bg-green-600 hover:bg-green-700 rounded-full px-8 cursor-pointer"
                  onClick={() => router.push('/login')}
                >
                  Rebalance My Life
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-16 px-4 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-green-900 mb-12">
            Your Path to Digital Wellness
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card
              className="border-green-100 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-2xl"
              data-aos="fade-right"
              data-aos-duration="3000"
            >
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-green-800">Self-Awareness</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-green-600">
                  Track your screen time and understand your emotional patterns
                  with mindful insights.
                </p>
              </CardContent>
            </Card>

            <Card
              className="border-green-100 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-2xl"
              data-aos="zoom-out"
              data-aos-duration="1500"
            >
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Focus className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle className="text-green-800">Focus Mode</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-green-600">
                  Discard distractions and build healthy digital habits with
                  gentle guidance.
                </p>
              </CardContent>
            </Card>

            <Card
              className="border-green-100 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-2xl"
              data-aos="zoom-out"
              data-aos-duration="1500"
            >
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mountain className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-green-800">Offline Boost</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-green-600">
                  Try daily offline challenges inspired by Nepali culture and
                  nature.
                </p>
              </CardContent>
            </Card>

            <Card
              className="border-green-100 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-2xl"
              data-aos="fade-left"
              data-aos-duration="3000"
            >
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-green-800">
                  Reflect & Connect
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-green-600">
                  Share your journey anonymously and connect with like-minded
                  peers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mood Journal */}
      <section className="py-16 px-4 bg-white/60">
        <div className="max-w-2xl mx-auto">
          <Card className="border-green-100 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-green-800 text-center">
                Daily Reflection
              </CardTitle>
              <p className="text-green-600 text-center">
                How do you feel after scrolling?
              </p>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Share your thoughts and feelings... This is a safe space for reflection."
                className="min-h-[120px] border-green-200 focus:border-green-400 rounded-xl resize-none"
              />
              <Button
                className="w-full mt-4 bg-green-600 hover:bg-green-700 rounded-xl"
                onClick={() => router.push('/login')}
              >
                Save Reflection
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Progress Tracker */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Card
            className="border-green-100 shadow-lg rounded-2xl bg-gradient-to-br from-green-50 to-amber-50"
            data-aos="flip-left"
            data-aos-easing="ease-out-cubic"
            data-aos-duration="3000"
          >
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-green-800 mb-4">
                Your Growth Journey
              </CardTitle>
              <p className="text-green-600">
                Watch your digital wellness tree grow as you progress
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex justify-center mb-6">
                <div className="text-6xl">🌱</div>
              </div>
              <div className="space-y-4 max-w-md mx-auto">
                <div className="flex justify-between text-sm text-green-700">
                  <span>Digital Wellness Level</span>
                  <span>Level 3</span>
                </div>
                <Progress value={65} className="h-3 bg-green-100" />
                <div className="flex justify-between text-xs text-green-600">
                  <span>Seedling</span>
                  <span>Sapling</span>
                  <span>Tree</span>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-800">7</div>
                  <div className="text-sm text-green-600">Days Active</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-800">3h</div>
                  <div className="text-sm text-green-600">Time Saved</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-800">12</div>
                  <div className="text-sm text-green-600">Challenges Done</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Digital Dependency Assessment */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-green-900 mb-12">
            How Dependent Are You? Take the Test
          </h2>
          <Card className="border-green-100 shadow-xl rounded-3xl">
            <CardContent className="p-8">
              <div className="space-y-6">
                {/* Question 1 */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h4 className="font-bold text-green-800 mb-4">
                    1. How do you feel when your phone battery dies?
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-green-600 mr-2">😌</span>
                      <span className="text-gray-700">Relieved and free</span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-yellow-600 mr-2">😐</span>
                      <span className="text-gray-700">
                        Slightly inconvenienced
                      </span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-orange-600 mr-2">😰</span>
                      <span className="text-gray-700">
                        Anxious and disconnected
                      </span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-red-600 mr-2">😱</span>
                      <span className="text-gray-700">
                        Panic and rush to charge
                      </span>
                    </button>
                  </div>
                </div>

                {/* Question 2 */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h4 className="font-bold text-green-800 mb-4">
                    2. First thing you do when you wake up?
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-green-600 mr-2">🌅</span>
                      <span className="text-gray-700">Stretch and breathe</span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-yellow-600 mr-2">☕</span>
                      <span className="text-gray-700">Make tea/coffee</span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-orange-600 mr-2">📱</span>
                      <span className="text-gray-700">Check notifications</span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-red-600 mr-2">📲</span>
                      <span className="text-gray-700">Scroll social media</span>
                    </button>
                  </div>
                </div>

                {/* Question 3 */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h4 className="font-bold text-green-800 mb-4">
                    3. How often do you check your phone per day?
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-green-600 mr-2">🟢</span>
                      <span className="text-gray-700">Less than 20 times</span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-yellow-600 mr-2">🟡</span>
                      <span className="text-gray-700">20-50 times</span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-orange-600 mr-2">🟠</span>
                      <span className="text-gray-700">50-100 times</span>
                    </button>
                    <button className="p-3 text-left border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all">
                      <span className="text-red-600 mr-2">🔴</span>
                      <span className="text-gray-700">
                        100+ times (I lost count)
                      </span>
                    </button>
                  </div>
                </div>

                {/* Results Preview */}
                <div className="bg-gradient-to-br from-green-100 to-pink-100 rounded-2xl p-6 border-2 border-dashed border-green-300">
                  <div className="text-center">
                    <div className="text-4xl mb-4">🎯</div>
                    <h4 className="font-bold text-green-800 mb-2">
                      Your Digital Dependency Level
                    </h4>
                    <p className="text-green-600 mb-4">
                      Complete the assessment to see your personalized results
                      and get custom recommendations
                    </p>
                    <div className="flex items-center justify-center gap-4 mb-4">
                      <div className="w-4 h-4 bg-green-400 rounded-full"></div>
                      <span className="text-sm text-gray-600">
                        Mindful User
                      </span>
                      <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                      <span className="text-sm text-gray-600">
                        Moderate Risk
                      </span>
                      <div className="w-4 h-4 bg-red-400 rounded-full"></div>
                      <span className="text-sm text-gray-600">
                        High Dependency
                      </span>
                    </div>
                    <Button
                      className="bg-green-600 hover:bg-green-700 rounded-full px-8 cursor-pointer"
                      onClick={() => router.push('/login')}
                    >
                      Complete Assessment
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TreePine className="h-6 w-6" />
                <span className="font-bold text-xl">Sankalpa Nepal</span>
              </div>
              <p className="text-green-200">
                Empowering Nepali youth to build healthier relationships with
                technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-green-200">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Community
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-green-200">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Language</h4>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-green-600 text-white bg-green-700 cursor-pointer"
                >
                  <Globe className="h-4 w-4 mr-1" />
                  English
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-green-600 bg-green-700 text-white cursor-pointer"
                >
                  नेपाली
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-200">
            <p>&copy; 2025 Sankalpa. Made for digital wellness.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
