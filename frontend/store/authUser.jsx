import {create} from 'zustand';
import toast from 'react-hot-toast';
import axios from 'axios';

export const useAuthStore = create(set => ({
    user: null,
    isCheckingAuth: true,
    isSigningUp: false,
    isLoggingIn: false,
    isLoggingOut: false,
    signup: async (email, username, password) => {
        set({ isSigningUp: true });
        try {
            const response = await axios.post('http://localhost:3000/api/v1/auth/signup', {
                email,
                username,
                password
            });
            set({ user: response.data.user, isSigningUp: false });
            toast.success('Signup successful');
        } catch (error) {
            console.error('Signup error:', error.response.data);
            toast.error('Signup failed. Please try again.');
        }
    },
    login: async (email, password) => {
        set({ isLoggingIn: true });
      try {
        const response = await axios.post('http://localhost:3000/api/v1/auth/login', {
          email,
          password
        });
        set({ user: response.data.user, isLoggingIn: false });
        toast.success('Login successful');
      } catch (error) {
        console.error('Login error:', error);
        toast.error('Login failed. Please try again.');
      }

  },
}));
