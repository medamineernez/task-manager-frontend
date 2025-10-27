'use server'
import { cookies } from 'next/headers';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000';

export interface User {
  id: string;
  name: string;
  email: string;
}

async function validateTokenAndGetUser(token: string): Promise<User | null> {
  try {
    console.log('Validating token with:', `${API_BASE_URL}/api/auth/me`);
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.log('Token validation failed:', response.status, response.statusText);
      return null;
    }

    const data = await response.json();
    console.log('Token validation response:', data);
    
    if (data.status && data.data) {
      return {
        id: data.data.id.toString(),
        name: data.data.name,
        email: data.data.email,
      };
    }

    console.log('No user data in response');
    return null;
  } catch (error) {
    console.error('Token validation error:', error);
    return null;
  }
}

export async function getServerUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const authToken = cookieStore.get('auth_token');
  console.log('authToken:zzzzzzz', authToken);

  console.log('getServerUser - authToken exists:', !!authToken);
  console.log('getServerUser - authToken value:', authToken?.value?.substring(0, 20));
  
  if (!authToken) {
    console.log('getServerUser - No auth token found in cookies');
    return null;
  }

  console.log('getServerUser - Validating token...');
  const user = await validateTokenAndGetUser(authToken.value);
  
  if (!user) {
    console.log('getServerUser - Token validation failed');
    return null;
  }

  console.log('getServerUser - User validated successfully:', user.email);
  return user;
}

export async function requireAuth(): Promise<User> {
  const user = await getServerUser();
  
  if (!user) {
    throw new Error('Authentication required');
  }
  
  return user;
}
