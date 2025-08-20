'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Frown, Heart, Meh, Plus, Smartphone, Smile, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import axios from 'axios';
import { backendApi } from '@/lib/constant';

// Dummy Data (same as before)
const dummyData = {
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
  moodEntries: [
    {
      date: '2024-01-20',
      mood: 4,
      note: 'Felt great after morning walk instead of scrolling!',
    },
    {
      date: '2024-01-19',
      mood: 2,
      note: "Anxious after seeing everyone's vacation photos",
    },
    {
      date: '2024-01-18',
      mood: 5,
      note: 'Learned guitar chords - so fulfilling!',
    },
  ],
  dopamineEntries: [
    { app: 'Instagram', trigger: 'boredom', mood: 2, time: '10:30 AM' },
    { app: 'TikTok', trigger: 'anxiety', mood: 3, time: '2:15 PM' },
    { app: 'Facebook', trigger: 'fomo', mood: 2, time: '8:45 PM' },
  ],
};

const JournalSection = () => {
  const [open, setOpen] = useState(false);
  const [moodValue, setMoodValue] = useState([3]);
  const [screenTimeHours, setScreenTimeHours] = useState([4]);
  const [moods, setMoods] = useState([]);

  const [formData, setFormData] = useState({
    note: '',
    mood: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fetchMoods = async () => {
    try {
      const res = await axios.get(`${backendApi}/mood`, {
        withCredentials: true,
      });
      if (res.status === 200) {
        setMoods(res.data.moods); // Or adjust based on your actual response structure
      }
    } catch (err) {
      console.error('Failed to fetch goals:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${backendApi}/mood/submit`, formData, {
        withCredentials: true,
      });
      if (response.status === 201) {
        setOpen(false);
        setFormData({ note: '', mood: '' }); // Reset form
        fetchMoods();
      }
    } catch (error) {
      console.error('Error posting event:', error);
      alert('Failed to set goal. Please try again.');
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
          Self Awareness & Journal
        </h2>
        <Button
          className="bg-pink-500 hover:bg-pink-600"
          onClick={() => setOpen(true)}
        >
          <Plus className="mr-2" size={16} />
          New Entry
        </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-sm max-h-[95vh] overflow-y-auto">
            <DialogHeader className="mb-4 space-y-4">
              <DialogTitle className="text-center sm:text-xl">
                How are you feeling today?
              </DialogTitle>
              <DialogDescription className="text-center text-sm text-gray-500">
                Feel free to share your thoughts, emotions, or anything on your
                mind.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-4">
                <div>
                  <label className="block font-medium text-sm">
                    Share your note
                  </label>
                  <input
                    type="text"
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium text-sm">
                    How do you rate your feeling? (0 - 5)
                  </label>
                  <input
                    type="number"
                    name="mood"
                    value={formData.mood}
                    onChange={handleChange}
                    min={0}
                    max={5}
                    className="w-full border p-2 rounded"
                    required
                  />
                </div>

                <DialogFooter>
                  <Button
                    type="submit"
                    className="w-full bg-pink-500 hover:bg-pink-600 text-white  py-6"
                  >
                    Share Your Mood
                  </Button>
                </DialogFooter>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Recent Mood Entries */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="mr-2 text-pink-500" size={20} />
                Recent Mood Entries
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {moods.slice(0, 3).map((mood, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">
                      {mood?.createdAt.split('T')[0]}
                    </span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < mood.mood
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{mood?.note}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Mood Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="mr-2 text-pink-500" size={20} />
                Mood Tracker
              </CardTitle>
              <p className="text-red-500">In progress</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">
                  How do you feel right now?
                </Label>
                <div className="mt-4 flex justify-center space-x-8">
                  <button
                    onClick={() => setMoodValue([1])}
                    className={`p-3 rounded-full transition-all ${
                      moodValue[0] <= 2
                        ? 'bg-red-100 text-red-600'
                        : 'text-gray-400 hover:text-red-400'
                    }`}
                  >
                    <Frown size={32} />
                  </button>
                  <button
                    onClick={() => setMoodValue([3])}
                    className={`p-3 rounded-full transition-all ${
                      moodValue[0] === 3
                        ? 'bg-yellow-100 text-yellow-600'
                        : 'text-gray-400 hover:text-yellow-400'
                    }`}
                  >
                    <Meh size={32} />
                  </button>
                  <button
                    onClick={() => setMoodValue([5])}
                    className={`p-3 rounded-full transition-all ${
                      moodValue[0] >= 4
                        ? 'bg-green-100 text-green-600'
                        : 'text-gray-400 hover:text-green-400'
                    }`}
                  >
                    <Smile size={32} />
                  </button>
                </div>
                <Slider
                  value={moodValue}
                  onValueChange={setMoodValue}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full mt-4"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Very Sad</span>
                  <span>Neutral</span>
                  <span>Very Happy</span>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">
                  How did you feel after your last scrolling session?
                </Label>
                <Textarea
                  placeholder="I felt anxious after seeing everyone's perfect lives on social media..."
                  className="mt-2"
                />
              </div>
              <Button className="w-full bg-pink-500 hover:bg-pink-600">
                Save Mood Entry
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Screen Time Assessment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Smartphone className="mr-2 text-blue-500" size={20} />
                Screen Time Analysis
              </CardTitle>

              <p className="text-red-500">In progress</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">
                  Daily screen time (hours)
                </Label>
                <div className="mt-2">
                  <Slider
                    value={screenTimeHours}
                    onValueChange={setScreenTimeHours}
                    max={12}
                    min={1}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>1h</span>
                    <span className="font-medium">{screenTimeHours[0]}h</span>
                    <span>12h</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium mb-3">Weekly Comparison</h4>
                <div className="grid grid-cols-7 gap-1">
                  {dummyData.screenTimeData.thisWeek.map((hours, index) => (
                    <div key={index} className="text-center">
                      <div className="text-xs text-gray-500 mb-1">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
                      </div>
                      <div className="bg-blue-200 rounded h-12 flex items-end justify-center">
                        <div
                          className="bg-blue-500 rounded w-full transition-all duration-300"
                          style={{ height: `${(hours / 8) * 100}%` }}
                        />
                      </div>
                      <div className="text-xs mt-1">{hours}h</div>
                    </div>
                  ))}
                </div>
              </div>

              <RadioGroup defaultValue="sometimes">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">
                    Do you check your phone first thing in the morning?
                  </Label>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="always" id="always" />
                    <Label htmlFor="always">Always (within 5 minutes)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sometimes" id="sometimes" />
                    <Label htmlFor="sometimes">
                      Sometimes (within 30 minutes)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="never" id="never" />
                    <Label htmlFor="never">Never (after 1 hour)</Label>
                  </div>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Dopamine Diary */}
          <Card className={'mb-20 lg:mb-0'}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="mr-2 text-purple-500" size={20} />
                Dopamine Diary
              </CardTitle>
              <p className="text-red-500">In progress</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-medium mb-3">Recent Entries</h4>
                {dummyData.dopamineEntries.slice(0, 2).map((entry, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-purple-200 last:border-b-0"
                  >
                    <div>
                      <span className="font-medium text-sm">{entry.app}</span>
                      <p className="text-xs text-gray-600">
                        Triggered by: {entry.trigger}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm">{entry.time}</div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={
                              i < entry.mood
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <Label className="text-sm font-medium">
                  Which app did you use most recently?
                </Label>
                <Input
                  placeholder="e.g., Instagram, TikTok, Facebook"
                  className="mt-2"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">
                  What triggered you to open it?
                </Label>
                <RadioGroup className="mt-2">
                  <div className="grid grid-cols-1 gap-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="boredom" id="boredom" />
                      <Label htmlFor="boredom">
                        Boredom - had nothing to do
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="anxiety" id="anxiety" />
                      <Label htmlFor="anxiety">
                        Anxiety/Stress - needed distraction
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="fomo" id="fomo" />
                      <Label htmlFor="fomo">FOMO - fear of missing out</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="habit" id="habit" />
                      <Label htmlFor="habit">
                        Pure habit - automatic behavior
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>
              <Button className="w-full bg-purple-500 hover:bg-purple-600">
                Log Entry
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default JournalSection;
