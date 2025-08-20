'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  BookOpen,
  Heart,
  Timer,
  Trophy,
  TreePine,
  Coins,
  CheckCircle,
  Settings,
} from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { backendApi } from '@/lib/constant';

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

const ProfileSection = () => {
  const { user } = useUserStore();
  const [token, setToken] = useState(0);
  const [stats, setStats] = useState({
    focus: 0,
    dailychallenge: 0,
    total: 0,
  });

  useEffect(() => {
    const fetchTokenData = async () => {
      try {
        const res = await axios.get(`${backendApi}/tokens/getToken`, {
          withCredentials: true,
        });
        const earnedTokens = res.data.earnedTokens;

        // Total Token
        const total = earnedTokens.reduce((sum, t) => sum + t.amount, 0);

        // Tokens by Source
        const focus = earnedTokens
          ?.filter((t) => t.source === 'focus_timer')
          ?.reduce((sum, t) => sum + t.amount, 0);

        const challenge = earnedTokens
          ?.filter((t) => t.source === 'Daily Challenge')
          ?.reduce((sum, t) => sum + t.amount, 0);

        setToken(total);
        setStats({ focus, dailychallenge: challenge, total });
      } catch (error) {
        console.error('Failed to fetch tokens:', error);
      }
    };

    fetchTokenData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
          Your Progress
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Summary */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {user?.firstName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1 capitalize">
                      {user?.firstName || 'User'}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Member since{' '}
                      {new Date(user?.createdAt).toLocaleDateString('en-US', {
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                    <Badge className="bg-green-500">
                      Level {dummyData.user.level} Digital Wellness Warrior
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {user?.streak?.currentStreak}
                    </div>
                    <div className="text-xs text-gray-600">Day Streak</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {token}
                    </div>
                    <div className="text-xs text-gray-600">Tokens</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {dummyData.user.totalOfflineHours}
                    </div>
                    <div className="text-xs text-gray-600">Offline Hours</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Stats */}
          <Card>
            <CardHeader>
              <CardTitle>This Week's Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    -{dummyData.weeklyStats.screenTimeReduction}h
                  </div>
                  <p className="text-xs text-gray-600">Screen Time Reduced</p>
                  <p className="text-xs text-green-600">↓ from last week</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {dummyData.weeklyStats.offlineActivities}
                  </div>
                  <p className="text-xs text-gray-600">Offline Activities</p>
                  <p className="text-xs text-blue-600">↑ 5 from last week</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {dummyData.weeklyStats.goalCompletion}%
                  </div>
                  <p className="text-xs text-gray-600">Goal Achievement</p>
                  <p className="text-xs text-purple-600">Excellent progress!</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {dummyData.weeklyStats.tokensEarned}
                  </div>
                  <p className="text-xs text-gray-600">Tokens Earned</p>
                  <p className="text-xs text-orange-600">This week</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="mr-2 text-yellow-500" size={20} />
                Achievements
              </CardTitle>
              <p className="text-red-500">In progress</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {dummyData.achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg text-center transition-all hover:shadow-md ${
                      achievement.unlocked
                        ? 'bg-yellow-50 border-yellow-200'
                        : 'bg-gray-50 border-gray-200 opacity-60'
                    }`}
                  >
                    <div className="text-3xl mb-2">{achievement.icon}</div>
                    <p className="text-sm font-medium mb-1">
                      {achievement.name}
                    </p>
                    <p className="text-xs text-gray-600 mb-2">
                      {achievement.description}
                    </p>
                    {achievement.unlocked ? (
                      <Badge className="bg-yellow-500 text-xs">Unlocked</Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs">
                        Locked
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Offline Tree */}
          <Card className="bg-gradient-to-b from-green-50 to-green-100 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center text-green-700">
                <TreePine className="mr-2" size={20} />
                Your Offline Tree
              </CardTitle>
              <p className="text-red-500">In progress</p>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-8xl mb-4">
                {dummyData.user.level >= 5
                  ? '🌳'
                  : dummyData.user.level >= 3
                  ? '🌲'
                  : '🌱'}
              </div>
              <h3 className="text-xl font-bold text-green-700 mb-2">
                Level {dummyData.user.level} Tree
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {dummyData.user.level >= 5
                  ? "Mighty Oak - You're a digital wellness master!"
                  : dummyData.user.level >= 3
                  ? 'Growing Strong - Keep nurturing your offline habits!'
                  : 'Young Sapling - Every journey starts with a single step!'}
              </p>
              <div className="bg-white rounded-lg p-4 border border-green-200">
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress to Level {dummyData.user.level + 1}</span>
                  <span>75%</span>
                </div>
                <Progress value={75} className="h-3" />
                <p className="text-xs text-gray-500 mt-2">
                  Complete 3 more challenges to level up!
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Token Balance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Coins className="mr-2 text-yellow-500" size={20} />
                Token Balance
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="text-4xl font-bold text-yellow-600 mb-2">
                {token}
              </div>
              <p className="text-sm text-gray-600 mb-4">Tokens Available</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>This Week</span>
                  <span className="text-green-600">+{stats.total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Challenges</span>
                  <span className="text-blue-600">+{stats.dailychallenge}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Focus Sessions</span>
                  <span className="text-orange-600">+{stats.focus}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className={'mb-20 lg:mb-0'}>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3 p-2 bg-green-50 rounded-lg">
                <CheckCircle className="text-green-600" size={16} />
                <div className="flex-1">
                  <div className="text-sm font-medium">
                    Completed morning challenge
                  </div>
                  <div className="text-xs text-gray-500">2 hours ago</div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  +5 tokens
                </Badge>
              </div>
              <div className="flex items-center space-x-3 p-2 bg-blue-50 rounded-lg">
                <Timer className="text-blue-600" size={16} />
                <div className="flex-1">
                  <div className="text-sm font-medium">
                    Focus session completed
                  </div>
                  <div className="text-xs text-gray-500">4 hours ago</div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  +10 tokens
                </Badge>
              </div>
              <div className="flex items-center space-x-3 p-2 bg-purple-50 rounded-lg">
                <Heart className="text-purple-600" size={16} />
                <div className="flex-1">
                  <div className="text-sm font-medium">Mood entry logged</div>
                  <div className="text-xs text-gray-500">6 hours ago</div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  +3 tokens
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
