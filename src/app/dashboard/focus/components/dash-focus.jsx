'use client';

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
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { backendApi } from '@/lib/constant';
import axios from 'axios';
import {
  Play,
  Pause,
  RotateCcw,
  Target,
  Timer,
  CheckCircle,
} from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { toast } from 'sonner';

const FocusSection = () => {
  const [selectedGoal, setSelectedGoal] = useState('');
  const [timerActive, setTimerActive] = useState(false);
  const [initialTime, setInitialTime] = useState({ minutes: 25, seconds: 0 });
  const [timeLeft, setTimeLeft] = useState({ minutes: 25, seconds: 0 });
  const [activeGoalTitle, setActiveGoalTitle] = useState('');
  const [activeGoalId, setActiveGoalId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [open, setOpen] = useState(false);
  const [goals, setGoals] = useState([]);
  const [token, setToken] = useState(0);
  const [sessionsToday, setSessionsToday] = useState(0);

  const sessionCompletedRef = useRef(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fetchGoals = async () => {
    try {
      const res = await axios.get(`${backendApi}/goal/getgoal`, {
        withCredentials: true,
      });
      if (res.data.status === 'success') {
        setGoals(res.data.data.map((goal) => ({ ...goal, completed: false })));
      }
    } catch (err) {
      console.error('Failed to fetch goals:', err);
    }
  };

  const fetchTotalToken = async () => {
    try {
      const res = await axios.get(`${backendApi}/tokens/getToken`, {
        withCredentials: true,
      });
      if (res.data?.totalTokens) {
        setToken(res.data.totalTokens);
      }
    } catch (err) {
      console.error('Failed to fetch total tokens:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${backendApi}/goal/creategoal`,
        formData,
        {
          withCredentials: true,
        }
      );
      if (response.data.message === 'Goal created successfully.') {
        toast.success('Goal posted successfully!');
        setOpen(false);
        fetchGoals();
      }
    } catch (error) {
      console.error('Error posting event:', error);
      alert('Failed to set goal. Please try again.');
    }
  };

  useEffect(() => {
    fetchGoals();
    fetchTotalToken();
    const storedSessions = localStorage.getItem('sessionsToday');
    if (storedSessions) {
      setSessionsToday(parseInt(storedSessions, 10));
    }
  }, []);

  useEffect(() => {
    let interval;
    if (timerActive) {
      sessionCompletedRef.current = false;
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          const { minutes, seconds } = prevTime;

          if (minutes === 0 && seconds === 0) {
            clearInterval(interval);
            setTimerActive(false);

            if (!sessionCompletedRef.current) {
              sessionCompletedRef.current = true;
              setSessionsToday((prev) => {
                const updated = prev + 1;
                localStorage.setItem('sessionsToday', updated.toString());
                return updated;
              });

              if (activeGoalId) {
                setGoals((prevGoals) =>
                  prevGoals.map((goal) =>
                    goal._id === activeGoalId
                      ? { ...goal, completed: true }
                      : goal
                  )
                );
              }
              setActiveGoalId(null);
              setActiveGoalTitle('');

              if (initialTime.minutes === 25 && initialTime.seconds === 0) {
                const earnToken = async () => {
                  try {
                    await axios.post(
                      `${backendApi}/tokens/addToken`,
                      { amount: 5, source: 'focus_timer' },
                      { withCredentials: true }
                    );
                    setToken((prev) => prev + 5);
                    toast.success(
                      'Focus session complete! You earned 5 tokens.'
                    );
                  } catch (error) {
                    console.error('Token earn failed:', error);
                  }
                };
                earnToken();
              } else {
                toast.info(
                  'Session completed, but tokens are only awarded for 25-minute focus sessions.'
                );
              }
            }

            return { minutes: 0, seconds: 0 };
          }

          if (seconds === 0) {
            return { minutes: minutes - 1, seconds: 59 };
          } else {
            return { minutes, seconds: seconds - 1 };
          }
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timerActive, activeGoalId, initialTime.minutes, initialTime.seconds]);

  const prepareFocusSession = (goalId, goalTitle, minutes, seconds) => {
    if (timerActive && activeGoalId !== goalId) {
      toast.info('Finish your current focus session first!');
      return;
    }

    const goalToPrepare = goals.find((g) => g._id === goalId);
    if (goalToPrepare && goalToPrepare.completed) {
      toast.info('This goal session is already completed!');
      return;
    }

    setActiveGoalId(goalId);
    setActiveGoalTitle(goalTitle);
    setInitialTime({ minutes, seconds });
    setTimeLeft({ minutes, seconds });
    setTimerActive(false);
    sessionCompletedRef.current = false;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between ">
        <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
          Goal Setting & Focus Mode
        </h2>
        <Button
          className="bg-orange-500 hover:bg-orange-600"
          onClick={() => setOpen(true)}
        >
          <Target className="mr-2" size={16} />
          New Goal
        </Button>
        <Dialog open={open} onOpenChange={setOpen} fetchGoals={fetchGoals}>
          <DialogContent className="max-w-sm max-h-[95vh] overflow-y-auto">
            <DialogHeader className="mb-4 space-y-4">
              <DialogTitle className="text-center sm:text-xl">
                Set your Focus Goal
              </DialogTitle>
              <DialogDescription className="text-center text-sm text-gray-500">
                Create a new goal to help you focus better and track your
                progress.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-4">
                <div>
                  <label className="block font-medium text-sm">Title</label>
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
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white  py-6"
                  >
                    Set Goal
                  </Button>
                </DialogFooter>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-2 text-green-500" size={20} />
                Your Active Goals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {goals.slice(0, 6).map((goal) => (
                  <div
                    key={goal._id}
                    className={`p-4 rounded-lg border
                      ${
                        goal.completed
                          ? 'bg-green-100 border-green-300'
                          : 'bg-green-50 border-green-200'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{goal.title}</span>
                      <Button
                        className={`p-0 m-0 rounded-lg ${
                          goal.completed
                            ? 'bg-green-500 cursor-not-allowed'
                            : timerActive && activeGoalId !== goal._id
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-gray-400 hover:bg-green-600'
                        }`}
                        onClick={() => {
                          prepareFocusSession(goal._id, goal.title, 25, 0);
                        }}
                        disabled={
                          goal.completed ||
                          (timerActive && activeGoalId !== goal._id)
                        }
                      >
                        {goal.completed ? (
                          <CheckCircle className="p-0 m-0" size={20} />
                        ) : (
                          <Play className="p-0 m-0" />
                        )}
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {goal.description}
                    </p>
                    <Progress value={goal.progress || 0} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-2 text-orange-500" size={20} />
                Why Do You Use Your Phone?
              </CardTitle>
              <p className="text-red-500">In progress</p>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedGoal} onValueChange={setSelectedGoal}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="boredom" id="quiz-boredom" />
                    <Label htmlFor="quiz-boredom">
                      When I'm bored or have nothing to do
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="anxiety" id="quiz-anxiety" />
                    <Label htmlFor="quiz-anxiety">
                      To cope with anxiety or stress
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="social" id="quiz-social" />
                    <Label htmlFor="quiz-social">
                      To stay connected with friends
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="entertainment"
                      id="quiz-entertainment"
                    />
                    <Label htmlFor="quiz-entertainment">
                      For entertainment and fun
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="productivity"
                      id="quiz-productivity"
                    />
                    <Label htmlFor="quiz-productivity">
                      For work or productivity apps
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="news" id="quiz-news" />
                    <Label htmlFor="quiz-news">To stay updated with news</Label>
                  </div>
                </div>
              </RadioGroup>
              <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600">
                Get Personalized Goals
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Timer className="mr-2 text-red-500" size={20} />
                Focus Timer
              </CardTitle>
            </CardHeader>
            {activeGoalTitle && (
              <div className="text-sm text-gray-600 font-semibold pl-8">
                Focusing on:{' '}
                <span className="font-semibold text-gray-800 pl-2">
                  {activeGoalTitle}
                </span>
              </div>
            )}
            <CardContent className="text-center space-y-6 ">
              <div className="text-6xl lg:text-7xl font-mono font-bold text-gray-800">
                {String(timeLeft.minutes).padStart(2, '0')}:
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <div className="flex justify-center space-x-4">
                <Button
                  onClick={() => {
                    setTimerActive(!timerActive);
                  }}
                  className={`${
                    timerActive
                      ? 'bg-red-500 hover:bg-red-600'
                      : 'bg-green-500 hover:bg-green-600'
                  } px-6 py-3`}
                >
                  {timerActive ? <Pause size={20} /> : <Play size={20} />}
                  <span className="ml-2">
                    {timerActive ? 'Pause' : 'Start'}
                  </span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setTimerActive(false);
                    setTimeLeft(initialTime);
                    setActiveGoalId(null);
                    setActiveGoalTitle('');
                    sessionCompletedRef.current = false;
                  }}
                  className="px-6 py-3"
                >
                  <RotateCcw size={20} />
                  <span className="ml-2">Reset</span>
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    prepareFocusSession(null, '25m Work Session', 25, 0);
                  }}
                  disabled={timerActive}
                >
                  25m Work
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    prepareFocusSession(null, '5m Break Session', 5, 0);
                  }}
                  disabled={timerActive}
                >
                  5m Break
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    prepareFocusSession(null, '15m Focus Session', 15, 0);
                  }}
                  disabled={timerActive}
                >
                  15m Focus
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    prepareFocusSession(null, '30m Deep Session', 30, 0);
                  }}
                  disabled={timerActive}
                >
                  30m Deep
                </Button>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">
                  Complete sessions to earn tokens! 🪙
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-orange-600">
                      {sessionsToday}
                    </div>
                    <div className="text-xs text-gray-500">Sessions Today</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-yellow-600">
                      {token}
                    </div>
                    <div className="text-xs text-gray-500">Tokens Earned</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={'mb-20 lg:mb-0'}>
            <CardHeader>
              <CardTitle>Focus Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">2h 15m</div>
                <div className="text-sm text-gray-600">Focused Time Today</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">87%</div>
                  <div className="text-xs text-gray-600">Success Rate</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">12</div>
                  <div className="text-xs text-gray-500">Streak Days</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FocusSection;
