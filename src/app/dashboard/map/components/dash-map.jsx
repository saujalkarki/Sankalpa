'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { backendApi } from '@/lib/constant';
import axios from 'axios';
import {
  Calendar,
  CheckCircle,
  Coins,
  Headphones,
  MapPin,
  Music,
  Play,
  Plus,
  Star,
  Users,
  Wind,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

// Dummy Data (same as before)
const dummyData = {
  nearbyPlaces1: [
    {
      name: 'Ratna Park Youth Club',
      distance: '0.8 km',
      type: 'Sports & Activities',
      status: 'Open now',
      rating: 4.5,
      activities: ['Football', 'Basketball', 'Table Tennis'],
      address: 'Ratna Park, Kathmandu',
    },
    {
      name: 'Tundikhel Ground',
      distance: '1.2 km',
      type: 'Public Space',
      status: 'Always open',
      rating: 4.2,
      activities: ['Walking', 'Jogging', 'Morning Exercise'],
      address: 'Tundikhel, Kathmandu',
    },
    {
      name: 'Keshar Library',
      distance: '0.5 km',
      type: 'Library',
      status: 'Open until 8 PM',
      rating: 4.7,
      activities: ['Reading', 'Study Groups', 'Book Clubs'],
      address: 'New Road, Kathmandu',
    },
    {
      name: 'Patan Museum',
      distance: '2.1 km',
      type: 'Cultural Site',
      status: 'Open until 6 PM',
      rating: 4.8,
      activities: ['Art Viewing', 'Cultural Learning', 'Photography'],
      address: 'Patan Durbar Square',
    },
    {
      name: 'Swayambhunath Temple',
      distance: '3.2 km',
      type: 'Spiritual Site',
      status: 'Always open',
      rating: 4.9,
      activities: ['Meditation', 'Hiking', 'Spiritual Practice'],
      address: 'Swayambhu, Kathmandu',
    },
  ],
  hobbies: [
    {
      name: 'Art & Craft',
      icon: '🎨',
      match: 92,
      description: 'Perfect for creative expression',
    },
    {
      name: 'Sports',
      icon: '⚽',
      match: 78,
      description: 'Great for physical activity',
    },
    {
      name: 'Reading',
      icon: '📚',
      match: 85,
      description: 'Expand your knowledge',
    },
    {
      name: 'Music',
      icon: '🎵',
      match: 88,
      description: 'Learn traditional instruments',
    },
    {
      name: 'Photography',
      icon: '📷',
      match: 75,
      description: "Capture Nepal's beauty",
    },
    {
      name: 'Cooking',
      icon: '🍳',
      match: 70,
      description: 'Master Nepali cuisine',
    },
    {
      name: 'Gardening',
      icon: '🌱',
      match: 82,
      description: 'Connect with nature',
    },
    {
      name: 'Writing',
      icon: '✍️',
      match: 90,
      description: 'Express your thoughts',
    },
  ],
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
  audioContent: [
    {
      title: '3-Minute Breathing Exercise',
      duration: '3:00',
      type: 'Breathing',
      narrator: 'Sita Devi',
      language: 'Nepali/English',
      plays: 1247,
    },
    {
      title: '5-Minute Mindfulness Session',
      duration: '5:00',
      type: 'Meditation',
      narrator: 'Lama Tenzin',
      language: 'Nepali',
      plays: 892,
    },
    {
      title: 'The Wise Elephant - Nepali Folk Tale',
      duration: '8:30',
      type: 'Story',
      narrator: 'Grandmother Kamala',
      language: 'Nepali',
      plays: 2156,
    },
    {
      title: 'Mountain Meditation',
      duration: '10:00',
      type: 'Meditation',
      narrator: 'Monk Pemba',
      language: 'English',
      plays: 756,
    },
    {
      title: 'The Clever Farmer - Traditional Story',
      duration: '6:45',
      type: 'Story',
      narrator: 'Uncle Bishnu',
      language: 'Nepali',
      plays: 1834,
    },
  ],
};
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

const MapSection = () => {
  const [location, setLocation] = useState(null);
  const [loadingLocation, setLocationLoading] = useState(false);
  const [completed, setCompleted] = useState(true);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);
  const [challenge, setChallenge] = useState(null);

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
    };
    loadChallenge();
  }, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGetLocation = () => {
    console.log('triggered');
    setLocationLoading(true);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    console.log(1);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        console.log(1.1);
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setLocation(coords);
        console.log('📍 Location:', coords);

        try {
          console.log(2);
          // ✅ Send GET request with query params
          const response = await axios.get(
            `${backendApi}/get/locationrecommendations`,
            {
              params: {
                lat: coords.latitude,
                lng: coords.longitude,
              },
              withCredentials: true,
            }
          );

          console.log(3);
          const parsed = JSON.parse(response.data.content);

          // Now you can access the clean array
          const places = parsed.places;

          console.log(4);
          setNearbyPlaces(places);
          setLocationLoading(false);
        } catch (apiError) {
          setError(`❌ API Error: ${apiError.message}`);
        } finally {
          setLocationLoading(false);
        }
      },
      (err) => {
        setError(`❌ Error fetching location: ${err.message}`);
      }
    );
  };

  console.log(challenge);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
          Offline Activity Discovery
        </h2>
        <Button
          className="bg-blue-500 hover:bg-blue-600 cursor-pointer"
          onClick={handleGetLocation}
        >
          <MapPin className="mr-2" size={16} />
          Find Near Me
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Nearby Places */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="mr-2 text-red-500" size={20} />
                Nearby Places
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className={`grid grid-cols-1 ${
                  nearbyPlaces.length === 0
                    ? 'md:grid-cols-1'
                    : 'md:grid-cols-2'
                } ${
                  loadingLocation ? 'md:grid-cols-1' : 'md:grid-cols-2'
                } gap-4`}
              >
                {loadingLocation ? (
                  <div className="flex justify-center items-center py-10">
                    <div className="w-8 h-8 border-4 border-blue-500 text-center border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : Array.isArray(nearbyPlaces) && nearbyPlaces.length > 0 ? (
                  nearbyPlaces.map((place, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h4 className="font-medium text-lg">{place.name}</h4>
                          <p className="text-sm text-gray-600">
                            {place.distance} away
                          </p>
                          <p className="text-xs text-blue-600 mb-2">
                            {place.status} • {place.type}
                          </p>
                          <div className="flex items-center mb-2">
                            <Star
                              className="text-yellow-400 fill-current"
                              size={14}
                            />
                            <span className="text-sm ml-1">{place.rating}</span>
                          </div>
                        </div>
                        <Button
                          onClick={() => {
                            const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${location.latitude},${location.longitude}&destination=${place.latitude},${place.longitude}`;
                            window.open(mapsUrl, '_blank');
                          }}
                          size="sm"
                          variant="outline"
                        >
                          Visit
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {place.activities.map((activity, actIndex) => (
                          <Badge
                            key={actIndex}
                            variant="secondary"
                            className="text-xs"
                          >
                            {activity}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <h1 className="text-center text-blue-600">
                    Click on "Find Near Me" to discover places of your interest.
                  </h1>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Hobby Recommender */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended Activities for You</CardTitle>
              <p className="text-red-500">In progress</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {dummyData.hobbies.slice(0, 8).map((hobby, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg border border-pink-200 text-center cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className="text-3xl mb-2">{hobby.icon}</div>
                    <p className="font-medium text-sm mb-1">{hobby.name}</p>
                    <p className="text-xs text-gray-600 mb-2">
                      {hobby.description}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      {hobby.match}% match
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Mind & Mood Boosters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Wind className="mr-2 text-cyan-500" size={20} />
                Mind & Mood Boosters
              </CardTitle>
              <p className="text-red-500">In progress</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {dummyData.audioContent.slice(0, 4).map((audio, index) => (
                <Button
                  key={index}
                  className="w-full justify-between bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border border-cyan-200 h-auto p-3"
                >
                  <div className="flex items-center">
                    <Play className="mr-3" size={16} />
                    <div className="text-left">
                      <div className="font-medium text-sm">{audio.title}</div>
                      <div className="text-xs opacity-75">
                        {audio.duration} • {audio.narrator}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs">
                    <Headphones className="inline mr-1" size={12} />
                    {audio.plays}
                  </div>
                </Button>
              ))}
              <Button className="w-full justify-start bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 h-auto p-3">
                <Music className="mr-3" size={16} />
                <div className="text-left">
                  <div className="font-medium text-sm">More Nepali Stories</div>
                  <div className="text-xs opacity-75">
                    Traditional wisdom & folk tales
                  </div>
                </div>
              </Button>
            </CardContent>
          </Card>

          {/* Daily Challenge */}
          <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center text-orange-700">
                <Calendar className="mr-2" size={20} />
                Today's Challenge
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-2">
                <div className="text-4xl mb-2">{challenge?.icon}</div>
                <h3 className="font-bold text-lg mb-2">{challenge?.title}</h3>
                <p className="text-gray-600 mb-4">{challenge?.description}</p>
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <Badge variant="secondary">{challenge?.difficulty}</Badge>
                  <div className="flex items-center">
                    <Coins className="mr-1" size={16} />
                    <span className="text-sm">{10} tokens</span>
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

          {/* Quick Stats */}
          <Card className={'mb-20 lg:mb-0'}>
            <CardHeader>
              <CardTitle>Offline Activity Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">18</div>
                <div className="text-sm text-gray-600">
                  Activities This Week
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">5</div>
                  <div className="text-xs text-gray-600">Places Visited</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">3</div>
                  <div className="text-xs text-gray-600">Events Joined</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MapSection;
