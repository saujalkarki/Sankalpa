'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Map,
  Users,
  Smartphone,
  Heart,
  Timer,
  Calendar,
  Trophy,
  TreePine,
  Coins,
  CheckCircle,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { backendApi } from '@/lib/constant';
import { useUserStore } from '@/store/useUserStore';
import { useRouter } from 'next/navigation';

// Dummy Data (same as before)
const dummyData = {
  user: {
    name: 'Priya',
    level: 3,
    tokens: 47,
    streak: 12,
    totalOfflineHours: 156,
    joinDate: '2024-01-15',
  },
  screenTimeData: {
    today: 3.5,
    yesterday: 5.2,
    thisWeek: [4.2, 5.1, 3.8, 4.5, 3.2, 6.1, 3.5],
    lastWeek: [6.2, 7.1, 5.8, 6.5, 5.2, 8.1, 7.5],
    mostUsedApps: [
      { name: 'Instagram', hours: 1.2, icon: '📷' },
      { name: 'TikTok', hours: 0.8, icon: '🎵' },
      { name: 'Facebook', hours: 0.6, icon: '👥' },
      { name: 'YouTube', hours: 0.9, icon: '📺' },
    ],
  },
  meetups: [
    {
      id: 1,
      title: 'Photography Walk - Bhaktapur',
      date: 'Tomorrow, 6:00 AM',
      location: 'Bhaktapur Durbar Square',
      attendees: 8,
      maxAttendees: 15,
      organizer: 'Rajesh K.',
      description: 'Capture the golden hour at historic Bhaktapur',
      category: 'Photography',
    },
    {
      id: 2,
      title: 'Book Reading Circle',
      date: 'Jan 25, 4:00 PM',
      location: 'Keshar Library',
      attendees: 12,
      maxAttendees: 20,
      organizer: 'Sita M.',
      description: "Discussing 'Seto Dharti' by Amar Neupane",
      category: 'Literature',
    },
    {
      id: 3,
      title: 'Traditional Music Jam',
      date: 'Jan 27, 7:00 PM',
      location: 'Music Nepal Studio',
      attendees: 6,
      maxAttendees: 10,
      organizer: 'Bikash S.',
      description: 'Learn and play traditional Nepali instruments',
      category: 'Music',
    },
    {
      id: 4,
      title: 'Hiking to Nagarkot',
      date: 'Jan 28, 5:00 AM',
      location: 'Bhaktapur Bus Park',
      attendees: 15,
      maxAttendees: 25,
      organizer: 'Adventure Club KTM',
      description: 'Watch sunrise from Nagarkot viewpoint',
      category: 'Adventure',
    },
  ],
  dailyChallenges: [
    {
      day: 'Monday',
      challenge: 'Greet Your Neighbors',
      description: "Say 'नमस्ते' to 3 people in your community today",
      icon: '🙏',
      difficulty: 'Easy',
      tokens: 5,
    },
    {
      day: 'Tuesday',
      challenge: 'Street Food Adventure',
      description: "Try a local street food you've never had before",
      icon: '🥟',
      difficulty: 'Easy',
      tokens: 5,
    },
    {
      day: 'Wednesday',
      challenge: 'Help Someone',
      description: 'Offer help to an elderly person or neighbor',
      icon: '🤝',
      difficulty: 'Medium',
      tokens: 10,
    },
    {
      day: 'Thursday',
      challenge: 'Learn Something New',
      description: 'Learn 5 new Nepali words or phrases',
      icon: '📝',
      difficulty: 'Medium',
      tokens: 10,
    },
    {
      day: 'Friday',
      challenge: 'Cultural Connection',
      description: 'Visit a local temple or cultural site',
      icon: '🏛️',
      difficulty: 'Medium',
      tokens: 10,
    },
    {
      day: 'Saturday',
      challenge: 'Nature Time',
      description: 'Spend 1 hour in a park or natural setting',
      icon: '🌳',
      difficulty: 'Easy',
      tokens: 8,
    },
    {
      day: 'Sunday',
      challenge: 'Family Time',
      description: 'Have a phone-free meal with family',
      icon: '👨‍👩‍👧‍👦',
      difficulty: 'Hard',
      tokens: 15,
    },
  ],
  achievements: [
    {
      name: 'First Steps',
      description: 'Complete your first offline challenge',
      unlocked: true,
      icon: '👣',
    },
    {
      name: 'Focus Master',
      description: 'Complete 10 Pomodoro sessions',
      unlocked: true,
      icon: '🎯',
    },
    {
      name: 'Community Helper',
      description: 'Share 5 positive stories',
      unlocked: true,
      icon: '🤝',
    },
    {
      name: 'Nature Lover',
      description: 'Visit 5 different outdoor locations',
      unlocked: false,
      icon: '🌿',
    },
    {
      name: 'Culture Explorer',
      description: 'Visit 3 cultural sites',
      unlocked: false,
      icon: '🏛️',
    },
    {
      name: 'Mindful Warrior',
      description: 'Complete 30 days of meditation',
      unlocked: false,
      icon: '🧘',
    },
    {
      name: 'Digital Detox Champion',
      description: 'Maintain 7-day streak',
      unlocked: true,
      icon: '🏆',
    },
    {
      name: 'Creative Soul',
      description: 'Complete 20 creative activities',
      unlocked: false,
      icon: '🎨',
    },
  ],
  weeklyStats: {
    screenTimeReduction: 2.3,
    offlineActivities: 18,
    goalCompletion: 87,
    tokensEarned: 156,
    challengesCompleted: 12,
    communityInteractions: 8,
  },
};

const HomeSection = () => {
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(true);
  const { user, token, setToken } = useUserStore();
  const [events, setEvents] = useState([]);
  const router = useRouter();
  let fetchDailyChallenge = async () => {
    const response = await axios.get(`${backendApi}/challange/daily`, {
      withCredentials: true,
    });

    return response.data;
  };

  useEffect(() => {
    const loadChallenge = async () => {
      const data = await fetchDailyChallenge();
      setChallenge(data?.challenge);
      setLoading(false);
    };
    loadChallenge();
    const fetchEvents = async () => {
      try {
        const res = await axios.get(`${backendApi}/events/gets`, {
          withCredentials: true,
        });
        if (res.data.status === 'success') {
          setEvents(res.data.data); // Or adjust based on your actual response structure
        }
      } catch (err) {
        console.error('Failed to fetch events:', err);
      }
    };

    fetchEvents();
  }, []);

  const postToken = async (amount, source) => {
    try {
      const response = await axios.post(
        `${backendApi}/tokens/addToken`,
        {
          amount,
          source,
        },
        {
          withCredentials: true,
        }
      );
      if (response.data.success) {
        console.log('Token added successfully!', response.data);
        // Optionally, you can update the UI or state here
      }
    } catch (error) {
      console.error('Error posting token:', error);
    }
  };

  async function markComplete() {
    try {
      const completeResponse = await axios.post(
        `${backendApi}/challange/complete`,
        {},
        { withCredentials: true }
      );
      console.log(completeResponse.data.success);
      if (completeResponse.data.success) {
        setCompleted(true);
        setChallenge((prev) => ({
          ...prev,
          isCompleted: true,
        }));
      }
    } catch (err) {
      console.error('Failed to fetch events:', err);
    }
  }

  function getDaysSinceCreation() {
    const createdDate = new Date(user?.createdAt);
    const today = new Date();

    createdDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffTime = today - createdDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
  }

  if (loading) return <div>Loading...</div>;
  if (!challenge) return <div>No challenge found today.</div>;

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl p-6 lg:p-8 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">
              Welcome, {user?.firstName || 'User'}!
            </h1>
            <p className="opacity-90 text-lg">
              Day {getDaysSinceCreation()} of your mindful journey
            </p>
          </div>
          <div className="mt-4 lg:mt-0 flex flex-wrap gap-4 lg:gap-6">
            <div className="flex items-center bg-white/20 rounded-lg px-3 py-2">
              <Coins className="mr-2" size={20} />
              <span className="font-medium">{token} tokens</span>
            </div>
            <div className="flex items-center bg-white/20 rounded-lg px-3 py-2">
              <Zap className="mr-2" size={20} />
              <span className="font-medium">
                {user?.streak?.currentStreak} day streak
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Challenge */}
        <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200 col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center text-orange-700">
              <Calendar className="mr-2" size={20} />
              Today's Challenge
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="text-center md:text-left">
                <div className="text-4xl mb-2">{challenge.icon}</div>
                <h3 className="font-bold text-lg mb-2">{challenge.title}</h3>
                <p className="text-gray-600 mb-4">{challenge.description}</p>
                <div className="flex items-center justify-center md:justify-start space-x-4 mb-4">
                  <Badge variant="secondary">{challenge.difficulty}</Badge>
                  <div className="flex items-center">
                    <Coins className="mr-1" size={16} />
                    <span className="text-sm">10 tokens</span>
                  </div>
                </div>
              </div>
              {challenge?.isCompleted ?? completed ? (
                <span className="flex items-center justify-center bg-green-300 text-white px-2 py-1 rounded-xl">
                  <CheckCircle className="mr-2" size={16} />
                  Completed
                </span>
              ) : (
                <Button
                  className={`${
                    challenge?.isCompleted
                      ? 'bg-green-300'
                      : 'bg-orange-500 hover:bg-orange-600'
                  } md:ml-6 cursor-pointer`}
                  onClick={() => {
                    postToken(10, 'Daily Challenge');
                    setToken(token + 10);
                    markComplete();
                  }}
                >
                  <CheckCircle className="mr-2" size={16} />
                  Mark Complete
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-start py-6 bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200"
              onClick={() => router.push('/dashboard/focus')}
            >
              <Timer className="mr-3" size={20} />
              <div className="text-left">
                <div className="font-medium">Start Focus Session</div>
                <div className="text-xs opacity-75">Pomodoro Timer</div>
              </div>
            </Button>
            <Button
              className="w-full justify-start py-6 bg-pink-50 text-pink-700 hover:bg-pink-100 border  border-pink-200"
              onClick={() => router.push('/dashboard/journals')}
            >
              <Heart className="mr-3" size={20} />
              <div className="text-left">
                <div className="font-medium">Log Your Mood</div>
                <div className="text-xs opacity-75">How are you feeling?</div>
              </div>
            </Button>
            <Button
              className="w-full justify-start py-6 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200"
              onClick={() => router.push('/dashboard/map')}
            >
              <Map className="mr-3" size={20} />
              <div className="text-left">
                <div className="font-medium">Explore Offline</div>
                <div className="text-xs opacity-75">Find activities nearby</div>
              </div>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Smartphone className="mr-2 text-green-600" size={20} />
              Screen Time Today
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Daily Goal</span>
                <span>{dummyData.screenTimeData.today}h / 4h</span>
              </div>
              <Progress
                value={(dummyData.screenTimeData.today / 4) * 100}
                className="h-3"
              />
              <p className="text-xs text-green-600 mt-2">
                ↓{' '}
                {(
                  dummyData.screenTimeData.yesterday -
                  dummyData.screenTimeData.today
                ).toFixed(1)}
                h from yesterday
              </p>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Weekly Goals</span>
                <span>5 / 7 completed</span>
              </div>
              <Progress value={71} className="h-3" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  -{dummyData.weeklyStats.screenTimeReduction}h
                </div>
                <p className="text-xs text-gray-600">Screen Time Reduced</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {dummyData.weeklyStats.offlineActivities}
                </div>
                <p className="text-xs text-gray-600">Offline Activities</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Trophy className="mr-2 text-yellow-500" size={20} />
              Recent Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {dummyData.achievements
              .filter((achievement) => achievement.unlocked)
              .slice(0, 3)
              .map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-2 bg-yellow-50 rounded-lg"
                >
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">
                      {achievement.name}
                    </div>
                    <div className="text-xs text-gray-600">
                      {achievement.description}
                    </div>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Most Used Apps */}
        <Card className={'col-span-2'}>
          <CardHeader>
            <CardTitle>Most Used Apps Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {dummyData.screenTimeData.mostUsedApps.map((app, index) => (
                <div
                  key={index}
                  className="text-center p-3 bg-gray-50 rounded-lg"
                >
                  <div className="text-2xl mb-2">{app.icon}</div>
                  <div className="font-medium text-sm">{app.name}</div>
                  <div className="text-xs text-gray-600">{app.hours}h</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Meetups */}
        <Card className={'mb-20 lg:mb-0 col-span-1'}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="mr-2 text-purple-500" size={20} />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {events.slice(0, 2).map((event, index) => (
              <div key={index} className="p-3 border rounded-lg">
                <div className="font-medium text-sm mb-1">{event.title}</div>
                <div className="text-xs text-gray-600 mb-2">{event.date}</div>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {event.category}
                  </Badge>
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-black text-white hover:bg-gray-800 hover:text-white"
                  >
                    Join
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HomeSection;
