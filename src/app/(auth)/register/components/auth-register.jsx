'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useState } from 'react';
import Select from 'react-select';
import { backendApi } from '@/lib/constant';
import { ArrowLeft } from 'lucide-react';

// Interest options (40 fields)
const interestOptions = [
  { label: 'Web Development', value: 'web-development' },
  { label: 'Mobile App Development', value: 'mobile-app-development' },
  { label: 'Artificial Intelligence', value: 'ai' },
  { label: 'Machine Learning', value: 'machine-learning' },
  { label: 'Cybersecurity', value: 'cybersecurity' },
  { label: 'Blockchain Technology', value: 'blockchain' },
  { label: 'Data Science & Analytics', value: 'data-science' },
  { label: 'Cloud Computing', value: 'cloud-computing' },
  { label: 'Internet of Things', value: 'iot' },
  { label: 'Robotics', value: 'robotics' },
  { label: 'UI/UX Design', value: 'ui-ux' },
  { label: 'Graphic Design', value: 'graphic-design' },
  { label: 'Video Editing', value: 'video-editing' },
  { label: '3D Modeling & Animation', value: '3d-modeling' },
  { label: 'Game Development', value: 'game-development' },
  { label: 'AR/VR', value: 'ar-vr' },
  { label: 'Digital Marketing', value: 'digital-marketing' },
  { label: 'Content Creation', value: 'content-creation' },
  { label: 'Blogging & Writing', value: 'blogging' },
  { label: 'Photography', value: 'photography' },
  { label: 'Psychology', value: 'psychology' },
  { label: 'Astronomy', value: 'astronomy' },
  { label: 'Biology & Genetics', value: 'biology' },
  { label: 'Sustainability', value: 'sustainability' },
  { label: 'Finance & Investing', value: 'finance' },
  { label: 'Entrepreneurship', value: 'entrepreneurship' },
  { label: 'Public Speaking', value: 'public-speaking' },
  { label: 'Language Learning', value: 'language-learning' },
  { label: 'Travel', value: 'travel' },
  { label: 'Cooking', value: 'cooking' },
  { label: 'Music', value: 'music' },
  { label: 'Dance', value: 'dance' },
  { label: 'Film Making', value: 'film-making' },
  { label: 'Fashion', value: 'fashion' },
  { label: 'Fitness', value: 'fitness' },
  { label: 'Yoga', value: 'yoga' },
  { label: 'Philosophy', value: 'philosophy' },
  { label: 'Politics', value: 'politics' },
  { label: 'Volunteering', value: 'volunteering' },
  { label: 'Teaching', value: 'teaching' },
];

// Zod schema
const formSchema = z
  .object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    fieldOfInterest: z
      .array(z.string().min(1))
      .min(1, 'Select at least one interest'),
    contact: z
      .string()
      .min(10, 'Contact number must be at least 10 digits')
      .regex(/^\+?[0-9\s\-()]+$/, 'Invalid phone number'),
    email: z.string().email('Invalid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      fieldOfInterest: [],
      contact: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(values) {
    setIsLoading(true);

    try {
      const res = await axios.post(`${backendApi}/auth/register`, values, {
        withCredentials: true,
      });

      if (res.status === 200) {
        router.push('/login');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className=" relative w-full max-w-md border-gray-200 shadow-lg pt-0">
        <CardHeader className="space-y-1 bg-green-50 rounded-t-lg">
          <Button
            className="bg-green-600 hover:bg-green-100 hover:border  text-white hover:text-black cursor-pointer rounded-full absolute left-2 top-2 p-2"
            onClick={() => router.push('/')}
          >
            <ArrowLeft className="h-5 w-5 transition-colors duration-200" />
          </Button>

          <CardTitle className="text-2xl font-bold text-center text-green-800 mt-2">
            Create Account
          </CardTitle>
          <CardDescription className="text-center text-gray-600 pb-2">
            Fill in your details to get started
          </CardDescription>
        </CardHeader>
        <CardContent className="px-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" {...register('firstName')} />
                {errors.firstName && (
                  <p className="text-xs text-red-500">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" {...register('lastName')} />
                {errors.lastName && (
                  <p className="text-xs text-red-500">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Field of Interest</Label>
              <Select
                isMulti
                options={interestOptions}
                className="text-sm"
                classNamePrefix="select"
                onChange={(selected) =>
                  setValue(
                    'fieldOfInterest',
                    selected.map((s) => s.value),
                    { shouldValidate: true }
                  )
                }
              />
              {errors.fieldOfInterest && (
                <p className="text-xs text-red-500">
                  {errors.fieldOfInterest.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact">Contact Number</Label>
              <Input id="contact" {...register('contact')} />
              {errors.contact && (
                <p className="text-xs text-red-500">{errors.contact.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" {...register('email')} />
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input type="password" id="password" {...register('password')} />
              {errors.password && (
                <p className="text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                type="password"
                id="confirmPassword"
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && (
                <p className="text-xs text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white"
              disabled={isLoading}
            >
              {isLoading ? 'Creating...' : 'Create Account'}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              By creating an account, you agree to our{' '}
              <a href="#" className="text-green-600 hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-green-600 hover:underline">
                Privacy Policy
              </a>
              .
            </p>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <a
                href="/login"
                className="text-green-600 hover:underline font-medium"
              >
                Sign in
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
