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
  Crown,
  Headphones,
  MapPin,
  MessageCircle,
  Music,
  Play,
  Plus,
  Star,
  Users,
  Wind,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import Meetups from '../page';
import { toast } from 'sonner';

// Dummy Data (same as before)
const dummyData = {
  nearbyPlaces: [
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

const Meetup = () => {
  const [formData, setFormData] = useState({
    title: '',
    time: '',
    location: '',
    totalAttendees: 4,
    category: '',
    description: '',
  });
  const [open, setOpen] = useState(false);
  const [events, setEvents] = useState([]);

  const [joinedEvents, setJoinedEvents] = useState({});

  const handleJoinClick = (eventId) => {
    if (joinedEvents[eventId]) return;
    setJoinedEvents((prev) => ({ ...prev, [eventId]: true }));
    // Increment the attendee count locally
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event._id === eventId
          ? {
              ...event,
              attendees: (event.attendees ?? 0) + 1,
            }
          : event
      )
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${backendApi}/events/create`,
        formData,
        {
          withCredentials: true,
        }
      );
      if (response.data.message === 'Event created successfully!') {
        setFormData({
          title: '',
          time: '',
          location: '',
          totalAttendees: 4,
          category: '',
          description: '',
        });
        setOpen(false);
        toast.success(response.data.message);
        fetchEvents();
      }
    } catch (error) {
      console.error('Error posting event:', error);
      alert('Failed to post event');
    }
  };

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

  useEffect(() => {
    fetchEvents();
  }, []);
  return (
    <div className="space-y-6">
      <div className="">
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <div className="flex gap-2 items-center">
                <Users className="text-indigo-500" size={20} />
                <p className="sm:text-xl text-sm">Meetups & Events</p>
              </div>
              <Button
                className="max-w-[150px] bg-indigo-500 hover:bg-indigo-600"
                onClick={() => setOpen(true)}
              >
                <div className="flex text-center gap-2">
                  <Plus className="" size={24} />
                  <div className="hidden sm:block text-sm">Create Event</div>
                </div>
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-5">
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-sm max-h-[95vh] overflow-y-auto">
                  <DialogHeader className="mb-4">
                    <DialogTitle className="text-center sm:text-xl">
                      Post your Event
                    </DialogTitle>
                    <DialogDescription className="text-center text-sm text-gray-500">
                      Bring people together around a hobby, idea, or activity
                      you care about.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <label className="block font-medium text-sm">
                          Title
                        </label>
                        <input
                          type="text"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          className="w-full border p-2 rounded"
                          required
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-sm">
                          Time
                        </label>
                        <input
                          type="string"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full border p-2 rounded"
                          required
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-sm">
                          Location
                        </label>
                        <input
                          type="string"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          className="w-full border p-2 rounded"
                          required
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-sm">
                          Total Attendees
                        </label>
                        <input
                          type="number"
                          name="totalAttendees"
                          value={formData.totalAttendees}
                          onChange={handleChange}
                          className="w-full border p-2 rounded"
                          max={20}
                          min={4}
                          required
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-sm">
                          Relevant Category
                        </label>
                        <input
                          type="text"
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="w-full border p-2 rounded"
                          required
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-sm">
                          Description
                        </label>
                        <textarea
                          rows="4"
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          className="w-full border p-2 rounded"
                          required
                        />
                      </div>

                      <DialogFooter>
                        <Button
                          type="submit"
                          className="w-full bg-indigo-500 text-white hover:bg-indigo-600 py-6"
                        >
                          POST EVENT
                        </Button>
                      </DialogFooter>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
              <Button variant="outline" className="h-20">
                <div className="text-center">
                  <Calendar className="mx-auto mb-2" size={24} />
                  <div className="text-sm">Browse Events</div>
                  <div className="text-xs opacity-75">
                    Find activities to join
                  </div>
                </div>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.slice(0,6).map((event, index) => (
                <Card className="relative overflow-hidden border-0 shadow-lg bg-blue-50" key={index}>
                  <div className="absolute inset-0" />

                  <CardHeader className="relative pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Crown className="h-5 w-5 text-amber-600" />
                          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                            {event.title}
                          </h2>
                        </div>
                        <p className="text-sm text-amber-700 dark:text-amber-300 font-medium">
                          {event.time}
                        </p>
                      </div>
                 {event.isHost?<span className='border rounded-full px-2 bg-green-400 text-white'>Host</span>:<Button
                        size="sm"
                        className="bg-indigo-500 hover:bg-indigo-600 text-white hover:text-white shadow-md"
                     
                      >Join
                      </Button>}
                    </div>
                  </CardHeader>

                  <CardContent className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-green-600" />
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        >
                          {`${event.attendees ?? 0}/${
                            event.totalAttendees
                          } people`}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">{event.category}</span>
                      </div>
                    </div>

                    <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg p-3 border border-amber-200 dark:border-amber-800">
                      <div className="flex items-start gap-2">
                        <MessageCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Meetup;
