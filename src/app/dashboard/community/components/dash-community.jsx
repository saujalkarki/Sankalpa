'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Heart, MessageCircle, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import SharingForm from './story-sharing-form';
import axios from 'axios';
import { backendApi } from '@/lib/constant';

const CommunitySection = () => {
  const [posts, setPosts] = useState([]);
  const [open, setOpen] = useState(false);

  async function fetchCommunityForms() {
    try {
      const response = await axios.get(`${backendApi}/community-form`, {
        withCredentials: true,
      });

      if (response.status === 200) {
        setPosts(response.data.forms);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
  }

  useEffect(() => {
    fetchCommunityForms();
  }, []);

  function getRelativeTime(timestamp) {
    const now = new Date();
    const postDate = new Date(timestamp);

    const diffInSeconds = Math.floor(
      (now.getTime() - postDate.getTime()) / 1000
    );

    const units = [
      { label: 'year', seconds: 31536000 },
      { label: 'month', seconds: 2592000 },
      { label: 'week', seconds: 604800 },
      { label: 'day', seconds: 86400 },
      { label: 'hour', seconds: 3600 },
      { label: 'minute', seconds: 60 },
      { label: 'second', seconds: 1 },
    ];

    for (let unit of units) {
      const value = Math.floor(diffInSeconds / unit.seconds);
      if (value > 0) {
        return `${value} ${unit.label}${value > 1 ? 's' : ''} ago`;
      }
    }

    return 'Just now';
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
          Community
        </h2>
        <Button
          className="bg-blue-500 hover:bg-blue-600"
          onClick={() => setOpen(true)}
        >
          <Plus className="mr-2" size={16} />
          Share Story
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="mr-2 text-blue-500" size={20} />
                Community Reflections
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {posts.map((post) => (
                <div
                  key={post._id}
                  className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-lg">
                      {post?.userId?.firstName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-blue-700">
                          {post.userId.firstName} {post.userId.lastName}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {post.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                        {post.description}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>{getRelativeTime(post.createdAt)}</span>
                        <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                          <Heart size={12} />
                          <span>{post.likes}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Success Stories & Community Stats */}
        <div className="space-y-6">
          {/* Community Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Community Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">2,847</div>
                <div className="text-sm text-gray-600">Active Members</div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">156</div>
                  <div className="text-xs text-gray-600">Stories Shared</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">89</div>
                  <div className="text-xs text-gray-600">Events Created</div>
                </div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-lg font-bold text-orange-600">12,450</div>
                <div className="text-xs text-gray-600">
                  Hours Saved from Scrolling
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Challenge */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200 mb-20 lg:mb-0">
            <CardHeader>
              <CardTitle className="text-green-700">
                Weekly Community Challenge
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-3xl mb-2">🌱</div>
                <h4 className="font-bold mb-2">Plant a Tree Week</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Join 500+ members in planting trees across Nepal
                </p>
                <Progress value={68} className="mb-2" />
                <p className="text-xs text-gray-500 mb-3">
                  340/500 trees planted
                </p>
                <Button className="w-full bg-green-500 hover:bg-green-600">
                  Join Challenge
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <SharingForm
        open={open}
        setOpen={setOpen}
        fetchCommunityForms={fetchCommunityForms}
      />
    </div>
  );
};

export default CommunitySection;
