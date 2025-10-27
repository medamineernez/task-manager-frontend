'use client'

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Github from '../../../../public/icons/github';
import Google from '../../../../public/icons/google';
import Microsoft from '../../../../public/icons/microsoft';
import { useAuthStore } from '../../../store/authStore';
import { signupSchema, type SignupFormData } from '../../../lib/validations';
import { useRegisterMutation } from '../../../lib/mutations';
import { ZodError } from 'zod';
import { useRouter } from 'next/navigation';

export default function SignUpPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<Partial<SignupFormData>>({});
  const { login, isAuthenticated } = useAuthStore();
  const registerMutation = useRegisterMutation();

  useEffect(() => {
    if (isAuthenticated) {
      console.log('User is authenticated, redirecting to dashboard');
      router.push('/tasks');
    }
  }, [isAuthenticated, router]);

  async function handleSignUp(formData: FormData) {
    setErrors({});

    try {
      const rawData = {
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        password: formData.get('password') as string,
        password_confirmation: formData.get('password_confirmation') as string,
      };

      const validatedData = signupSchema.parse(rawData);
    
      const result = await registerMutation.mutateAsync(validatedData);
      console.log('Registration result:', result);

      const user = result.data?.user;
      const token = result.data?.token;
      
      if (!user || !token) {
        throw new Error('Registration response missing user or token');
      }

      const userData = {
        id: user.id.toString(),
        name: user.name,
        email: user.email
      };
      
      console.log('Logging in user...');
      await login(userData, token);
      console.log('Login completed, redirecting to dashboard');
      
      // Small delay to ensure state is updated
      setTimeout(() => {
        router.push('/dashboard');
      }, 100);
      
    } catch (error) {
      if (error instanceof ZodError) {
        const fieldErrors: Partial<SignupFormData> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof SignupFormData] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        console.error('Signup error:', error);
        const errorMessage = error instanceof Error ? error.message : 'Signup failed. Please try again.';
        setErrors({ email: errorMessage });
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10 animate-gradient"></div>
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float-delayed"></div>

      <div className="card max-w-md w-full relative z-10 backdrop-blur-sm bg-card/80">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="text-muted">Join us and start your journey</p>
        </div>

        <form action={handleSignUp} className="space-y-5">
          {/* Name Input */}
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                errors.name ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-accent'
              }`}
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Email Input */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                errors.email ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-accent'
              }`}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                errors.password ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-accent'
              }`}
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          {/* Password Confirmation Input */}
          <div className="space-y-2">
            <label htmlFor="password_confirmation" className="block text-sm font-medium">
              Confirm Password
            </label>
            <input
              id="password_confirmation"
              name="password_confirmation"
              type="password"
              className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                errors.password_confirmation ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-accent'
              }`}
              placeholder="••••••••"
            />
            {errors.password_confirmation && (
              <p className="text-sm text-red-500">{errors.password_confirmation}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={registerMutation.isPending}
            className="btn w-full py-3 text-base font-semibold relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="relative z-10">
              {registerMutation.isPending ? 'Creating Account...' : 'Sign Up'}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-hover to-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-border"></div>
          <span className="px-4 text-sm text-muted">or continue with</span>
          <div className="flex-1 border-t border-border"></div>
        </div>

        {/* Social Sign Up */}
        <div className="grid grid-cols-3 gap-3">
          <a href="/api/auth/google" className="flex items-center justify-center gap-2 px-4 py-3 border border-border rounded-lg hover:bg-background transition-colors">
            <Google/>
            <span className="text-sm font-medium">Google</span>
          </a>
          <a href="/api/auth/github" className="flex items-center justify-center gap-2 px-4 py-3 border border-border rounded-lg hover:bg-background transition-colors">
            <Github/>
            <span className="text-sm font-medium">GitHub</span>
          </a>
          <a href="/api/auth/microsoft" className="flex items-center justify-center gap-2 px-4 py-3 border border-border rounded-lg hover:bg-background transition-colors">
            <Microsoft/>
            <span className="text-sm font-medium">Microsoft</span>
          </a>
        </div>

        {/* Sign In Link */}
        <p className="text-center mt-6 text-sm text-muted">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-accent hover:text-accent-hover font-medium transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}