'use client';

import Link from 'next/link';
import Google from '../../../../../public/icons/google';
import Github from '../../../../../public/icons/github';
import { loginSchema, type LoginFormData } from '../../../../lib/validations';
import { ZodError } from 'zod';
import Microsoft from '../../../../../public/icons/microsoft';
import { useState } from 'react';
import { useLoginMutation } from '../../../../lib/mutations';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../../../store/authStore';

export default  function LoginForm() {
    const [errors, setErrors] = useState<Partial<LoginFormData>>({});
    const loginMutation = useLoginMutation();
    const router = useRouter();
    const { login } = useAuthStore();

  async function handleLogin(formData: FormData) {
    setErrors({});

    try {
      const rawData = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
      };

      const validatedData = loginSchema.parse(rawData);
      console.log('Attempting login with:', validatedData.email);

      const result = await loginMutation.mutateAsync(validatedData);
      console.log('Login response:', result);

      const user = result.data?.user;
      const token = result.data?.token;
      
      if (user && token) {
        const userData = {
          id: user.id.toString(),
          name: user.name,
          email: user.email
        };
        console.log('Login successful, storing credentials');
        await login(userData, token);
        
        // Small delay to ensure state is updated
        setTimeout(() => {
          console.log('Redirecting to dashboard');
          router.push('/dashboard');
        }, 100);
      } else {
        throw new Error('Invalid response: missing user or token');
      }
    } catch (error) {
      if (error instanceof ZodError) {
        const fieldErrors: Partial<LoginFormData> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof LoginFormData] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        console.error('Login error:', error);
        const errorMessage = error instanceof Error ? error.message : 'Login failed. Please try again.';
        setErrors({ email: errorMessage });
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10 animate-gradient"></div>
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float-delayed"></div>

      <div className="card max-w-md w-full relative z-10 backdrop-blur-sm bg-card/80">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-muted">Sign in to continue to your account</p>
        </div>

        <form action={handleLogin} className="space-y-5">
          {/* Email Input */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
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
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium">
                Password
              </label>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              required
              className={`w-full px-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                errors.password ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-accent'
              }`}
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center">
            <input
              id="rememberMe"
              name="rememberMe"
              type="checkbox"
              value="true"
              className="w-4 h-4 text-accent bg-background border-border rounded focus:ring-2 focus:ring-accent/50 cursor-pointer"
            />
            <label htmlFor="rememberMe" className="ml-2 text-sm cursor-pointer">
              Remember me for 30 days
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="btn w-full py-3 text-base font-semibold relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="relative z-10">
              {loginMutation.isPending ? 'Signing In...' : 'Sign In'}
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

        {/* Social Login */}
        <div className="grid grid-cols-3 gap-3">
          <a href="/api/auth/google" className="flex items-center justify-center gap-2 px-4 py-3 border border-border rounded-lg hover:bg-background transition-colors">
          <Google/>
            <span className="text-sm font-medium">Google</span>
          </a>
          <a href="/api/auth/github" className="flex items-center justify-center gap-2 px-4 py-3 border border-border rounded-lg hover:bg-background transition-colors">
          <Github/>
            <span className="text-sm font-medium">GitHub</span>
          </a>
          <a href="/api/auth/github" className="flex items-center justify-center gap-2 px-4 py-3 border border-border rounded-lg hover:bg-background transition-colors">
            <Microsoft/>
            <span className="text-sm font-medium">Microsoft</span>
          </a>
        </div>

        {/* Sign Up Link */}
        <p className="text-center mt-6 text-sm text-muted">
          <span>you don t have an account?{' '}</span>
          <Link href="/auth/signup" className="text-accent hover:text-accent-hover font-medium transition-colors">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}