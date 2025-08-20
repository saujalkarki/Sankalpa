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
import { useUserStore } from '@/store/useUserStore';
import { useState } from 'react';
import axios from 'axios';
import { backendApi } from '@/lib/constant';
import { ArrowLeft } from 'lucide-react';

// Zod schema
const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  const { setUser, setIsLoggedIn, isLoggedIn } = useUserStore();
  const router = useRouter();

  async function onSubmit(values) {
    setIsLoading(true);

    try {
      const res = await axios.post(`${backendApi}/auth/login`, values, {
        withCredentials: true,
      });

      if (res.status === 200) {
        setUser(res.data.user);
        console.log(isLoggedIn);
        setIsLoggedIn(true);
        console.log(isLoggedIn);
        router.push('/dashboard/home');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="relative w-full max-w-md border-gray-200 shadow-lg pt-0">
        <Button
          className="bg-green-600 hover:bg-green-100 hover:border  text-white hover:text-black cursor-pointer rounded-full absolute left-2 top-2 p-2"
          onClick={() => router.push('/')}
        >
          <ArrowLeft className="h-5 w-5 transition-colors duration-200" />
        </Button>
        <CardHeader className="space-y-1 bg-green-50 rounded-t-lg">
          <CardTitle className="text-2xl font-bold text-center text-green-800 mt-6">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-center text-gray-600 pb-7">
            Sign in to your account to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 bg-white">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                // onChange={changeEventHandler}
                {...register('email')}
                className="border-gray-300 focus:border-green-500 focus:ring-green-500"
              />
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                // onChange={changeEventHandler}
                {...register('password')}
                className="border-gray-300  focus:border-green-500 focus:ring-green-500"
              />
              {errors.password && (
                <p className="text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white"
              disabled={isLoading}
            >
              {!isLoading ? 'Sign In' : 'Signing in...'}
            </Button>
          </form>

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300" />
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-gray-600">
              Don&apos;t have an account?{' '}
              <a
                href="/register"
                className="text-green-600 hover:text-green-700 font-medium hover:underline"
              >
                Sign Up
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
