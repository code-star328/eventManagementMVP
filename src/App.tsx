import React, { useState } from 'react';
import { Calendar, Users, Settings, Plus, LogIn, UserPlus, Share2, MapPin, Clock, Star, Heart, Sparkles, Camera, Music, Gift, Coffee, Utensils, PartyPopper, Crown, Zap, Award, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  theme: string;
  rsvps: RSVP[];
  hostName: string;
  imageUrl: string;
  category: string;
}

interface RSVP {
  id: string;
  guestName: string;
  email: string;
  status: 'going' | 'maybe' | 'not-going';
  message?: string;
  avatar?: string;
}

const eventCategories = [
  { id: 'birthday', name: 'Birthday Party', icon: Gift, color: 'from-pink-500 to-rose-500' },
  { id: 'wedding', name: 'Wedding', icon: Heart, color: 'from-rose-500 to-pink-500' },
  { id: 'corporate', name: 'Corporate Event', icon: Award, color: 'from-blue-500 to-indigo-500' },
  { id: 'social', name: 'Social Gathering', icon: Users, color: 'from-purple-500 to-indigo-500' },
  { id: 'celebration', name: 'Celebration', icon: PartyPopper, color: 'from-yellow-500 to-orange-500' },
  { id: 'dinner', name: 'Dinner Party', icon: Utensils, color: 'from-green-500 to-emerald-500' }
];

const eventThemes = [
  { id: 'elegant', name: 'Elegant', preview: 'bg-gradient-to-br from-slate-800 to-slate-900' },
  { id: 'garden', name: 'Garden Party', preview: 'bg-gradient-to-br from-green-400 to-emerald-600' },
  { id: 'modern', name: 'Modern', preview: 'bg-gradient-to-br from-blue-500 to-purple-600' },
  { id: 'vintage', name: 'Vintage', preview: 'bg-gradient-to-br from-amber-400 to-orange-500' },
  { id: 'minimalist', name: 'Minimalist', preview: 'bg-gradient-to-br from-gray-100 to-gray-300' },
  { id: 'luxury', name: 'Luxury', preview: 'bg-gradient-to-br from-yellow-400 to-yellow-600' }
];

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'signup' | 'dashboard' | 'create-event' | 'event-details'>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Enchanted Garden Soirée',
      description: 'Join us for an magical evening under the stars with cocktails, live music, and enchanting garden views. Dress code: Garden party elegant.',
      date: '2025-07-15',
      time: '18:00',
      location: 'Botanical Gardens Conservatory',
      theme: 'garden',
      hostName: 'Isabella Martinez',
      imageUrl: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'social',
      rsvps: [
        { id: '1', guestName: 'Alexander Chen', email: 'alex@email.com', status: 'going', message: 'Can\'t wait for this magical evening!', avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150' },
        { id: '2', guestName: 'Sophia Rodriguez', email: 'sophia@email.com', status: 'maybe', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150' },
        { id: '3', guestName: 'Marcus Johnson', email: 'marcus@email.com', status: 'going', message: 'Looking forward to the live music!', avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150' }
      ]
    },
    {
      id: '2',
      title: 'Midnight Masquerade Ball',
      description: 'An elegant evening of mystery and sophistication. Don your finest attire and most beautiful mask for a night of dancing and celebration.',
      date: '2025-08-20',
      time: '20:00',
      location: 'Grand Ballroom, Heritage Hotel',
      theme: 'elegant',
      hostName: 'Victoria Sterling',
      imageUrl: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'celebration',
      rsvps: [
        { id: '4', guestName: 'Elena Vasquez', email: 'elena@email.com', status: 'going', avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150' },
        { id: '5', guestName: 'James Wilson', email: 'james@email.com', status: 'going', message: 'Already have my mask ready!', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150' }
      ]
    }
  ]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const handleLogin = (email: string, password: string) => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleSignup = (name: string, email: string, password: string) => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleCreateEvent = (eventData: Partial<Event>) => {
    const newEvent: Event = {
      id: Date.now().toString(),
      title: eventData.title || '',
      description: eventData.description || '',
      date: eventData.date || '',
      time: eventData.time || '',
      location: eventData.location || '',
      theme: eventData.theme || 'elegant',
      hostName: 'Isabella Martinez',
      imageUrl: eventData.imageUrl || 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: eventData.category || 'social',
      rsvps: []
    };
    setEvents([...events, newEvent]);
    setCurrentPage('dashboard');
  };

  const handleRSVP = (eventId: string, rsvpData: Omit<RSVP, 'id'>) => {
    setEvents(events.map(event => {
      if (event.id === eventId) {
        const newRSVP: RSVP = {
          id: Date.now().toString(),
          ...rsvpData
        };
        return {
          ...event,
          rsvps: [...event.rsvps, newRSVP]
        };
      }
      return event;
    }));
  };

  const renderLandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-pink-400/10 to-indigo-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="h-7 w-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
              </div>
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                  EventFlow
                </span>
                <p className="text-xs text-gray-500 font-medium">Create Magic</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentPage('login')}
                className="flex items-center space-x-2 px-6 py-3 text-gray-700 hover:text-purple-600 transition-all duration-300 rounded-full hover:bg-white/50"
              >
                <LogIn className="h-5 w-5" />
                <span className="font-medium">Sign In</span>
              </button>
              <button
                onClick={() => setCurrentPage('signup')}
                className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <UserPlus className="h-5 w-5" />
                <span className="font-semibold">Get Started</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 mb-8 shadow-lg border border-white/20">
              <Crown className="h-5 w-5 text-yellow-500" />
              <span className="text-sm font-semibold text-gray-700">Premium Event Management Platform</span>
              <Zap className="h-5 w-5 text-purple-500" />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                Craft Magical
              </span>
              <br />
              <span className="text-gray-800">Experiences</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Transform ordinary moments into extraordinary memories with our stunning digital invitations, 
              seamless RSVP management, and beautiful event experiences that captivate your guests.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={() => setCurrentPage('signup')}
                className="group inline-flex items-center space-x-3 px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg font-bold rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25"
              >
                <Plus className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
                <span>Create Your First Event</span>
              </button>
              
              <button className="inline-flex items-center space-x-3 px-10 py-5 bg-white/70 backdrop-blur-sm text-gray-700 text-lg font-semibold rounded-2xl hover:bg-white/90 transition-all duration-300 shadow-lg border border-white/20">
                <Camera className="h-6 w-6" />
                <span>View Gallery</span>
              </button>
            </div>
          </div>

          {/* Feature Preview Cards */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="group bg-white/60 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Sparkles className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Stunning Templates</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Choose from our collection of professionally designed templates that make every invitation a work of art.
              </p>
              <div className="flex space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg"></div>
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-lg"></div>
                <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-400 rounded-lg"></div>
              </div>
            </div>

            <div className="group bg-white/60 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Smart RSVP System</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Effortlessly track guest responses with real-time updates, automated reminders, and detailed analytics.
              </p>
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-green-400 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-blue-400 rounded-full border-2 border-white"></div>
                  <div className="w-8 h-8 bg-purple-400 rounded-full border-2 border-white"></div>
                </div>
                <span className="text-sm text-gray-500 font-medium">+24 attending</span>
              </div>
            </div>

            <div className="group bg-white/60 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Share2 className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Seamless Sharing</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Share your events across all platforms with one click. Integrate with calendars and social media effortlessly.
              </p>
              <div className="flex space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-xs font-bold">f</span>
                </div>
                <div className="w-6 h-6 bg-pink-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-xs font-bold">@</span>
                </div>
                <div className="w-6 h-6 bg-green-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-xs font-bold">W</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Categories Showcase */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-24 bg-white/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Perfect for Every Occasion
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From intimate gatherings to grand celebrations, create the perfect invitation for any event
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <div key={category.id} className="group bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20">
                  <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{category.name}</h3>
                  <p className="text-gray-600 text-sm">Create beautiful invitations tailored for your special {category.name.toLowerCase()}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Create Magic?
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Join thousands of event hosts who trust EventFlow to create unforgettable experiences
            </p>
            <button
              onClick={() => setCurrentPage('signup')}
              className="inline-flex items-center space-x-3 px-10 py-5 bg-white text-purple-600 text-lg font-bold rounded-2xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Star className="h-6 w-6" />
              <span>Start Creating Now</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const renderAuthForm = (type: 'login' | 'signup') => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10 w-full max-w-md border border-white/20">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            {type === 'login' ? 'Welcome Back' : 'Join EventFlow'}
          </h2>
          <p className="text-gray-600">
            {type === 'login' ? 'Sign in to manage your magical events' : 'Create your account and start crafting experiences'}
          </p>
        </div>

        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.target as HTMLFormElement);
          if (type === 'login') {
            handleLogin(
              formData.get('email') as string,
              formData.get('password') as string
            );
          } else {
            handleSignup(
              formData.get('name') as string,
              formData.get('email') as string,
              formData.get('password') as string
            );
          }
        }}>
          {type === 'signup' && (
            <div className="relative">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800 placeholder-gray-500"
              />
            </div>
          )}
          <div className="relative">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800 placeholder-gray-500"
            />
          </div>
          <div className="relative">
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800 placeholder-gray-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
          >
            {type === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
          <button
            onClick={() => setCurrentPage(type === 'login' ? 'signup' : 'login')}
            className="text-purple-600 hover:text-purple-700 transition-colors font-medium"
          >
            {type === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
          <div>
            <button
              onClick={() => setCurrentPage('landing')}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              ← Back to home
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  EventFlow
                </span>
                <p className="text-xs text-gray-500 font-medium">Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentPage('create-event')}
                className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus className="h-5 w-5" />
                <span className="font-semibold">New Event</span>
              </button>
              <button className="p-3 text-gray-600 hover:text-purple-600 transition-colors rounded-2xl hover:bg-white/50">
                <Settings className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Your Events</h1>
          <p className="text-xl text-gray-600">Manage your magical experiences and track guest responses</p>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Calendar className="h-16 w-16 text-purple-400" />
            </div>
            <h3 className="text-3xl font-bold text-gray-600 mb-4">No events yet</h3>
            <p className="text-gray-500 mb-10 text-lg">Create your first magical event to get started</p>
            <button
              onClick={() => setCurrentPage('create-event')}
              className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Create Your First Event
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="group bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer overflow-hidden border border-white/20"
                onClick={() => {
                  setSelectedEvent(event);
                  setCurrentPage('event-details');
                }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={event.imageUrl} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-gray-700">
                      {eventCategories.find(cat => cat.id === event.category)?.name}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{event.title}</h3>
                    <p className="text-sm opacity-90">{event.date} • {event.time}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">{event.description}</p>
                  
                  <div className="space-y-3 text-sm text-gray-500 mb-6">
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-4 w-4 text-purple-500" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="flex -space-x-2">
                        {event.rsvps.slice(0, 3).map((rsvp, index) => (
                          <div key={rsvp.id} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                            {rsvp.avatar ? (
                              <img src={rsvp.avatar} alt={rsvp.guestName} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-xs font-bold">
                                {rsvp.guestName.charAt(0)}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-700">
                          {event.rsvps.filter(r => r.status === 'going').length} attending
                        </p>
                        <p className="text-xs text-gray-500">
                          {event.rsvps.length} total responses
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-purple-600">
                      <span className="text-sm font-medium">View Details</span>
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderCreateEvent = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <header className="bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  EventFlow
                </span>
                <p className="text-xs text-gray-500 font-medium">Create Event</p>
              </div>
            </div>
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="text-gray-600 hover:text-gray-800 transition-colors font-medium"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/20">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Create Magical Event
            </h1>
            <p className="text-gray-600 text-lg">Design a beautiful invitation that your guests will love</p>
          </div>

          <form className="space-y-8" onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            handleCreateEvent({
              title: formData.get('title') as string,
              description: formData.get('description') as string,
              date: formData.get('date') as string,
              time: formData.get('time') as string,
              location: formData.get('location') as string,
              theme: formData.get('theme') as string,
              category: formData.get('category') as string,
              imageUrl: formData.get('imageUrl') as string,
            });
          }}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-3">Event Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="Enchanted Garden Soirée"
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800 placeholder-gray-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-3">Description</label>
                <textarea
                  name="description"
                  required
                  rows={4}
                  placeholder="Join us for a magical evening under the stars with cocktails, live music, and enchanting garden views..."
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm resize-none text-gray-800 placeholder-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Date</label>
                <input
                  type="date"
                  name="date"
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Time</label>
                <input
                  type="time"
                  name="time"
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-3">Location</label>
                <input
                  type="text"
                  name="location"
                  required
                  placeholder="Botanical Gardens Conservatory"
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800 placeholder-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Event Category</label>
                <select
                  name="category"
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800"
                >
                  {eventCategories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Theme</label>
                <select
                  name="theme"
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800"
                >
                  {eventThemes.map(theme => (
                    <option key={theme.id} value={theme.id}>{theme.name}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-3">Event Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  placeholder="https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg"
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800 placeholder-gray-500"
                />
              </div>
            </div>

            <div className="pt-8">
              <button
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl text-lg"
              >
                Create Magical Event
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  const renderEventDetails = () => {
    if (!selectedEvent) return null;

    const goingCount = selectedEvent.rsvps.filter(r => r.status === 'going').length;
    const maybeCount = selectedEvent.rsvps.filter(r => r.status === 'maybe').length;
    const notGoingCount = selectedEvent.rsvps.filter(r => r.status === 'not-going').length;

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <header className="bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="h-7 w-7 text-white" />
                </div>
                <div>
                  <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    EventFlow
                  </span>
                  <p className="text-xs text-gray-500 font-medium">Event Details</p>
                </div>
              </div>
              <button
                onClick={() => setCurrentPage('dashboard')}
                className="text-gray-600 hover:text-gray-800 transition-colors font-medium"
              >
                ← Back to Dashboard
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Event Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Hero Section */}
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20">
                <div className="relative h-64 md:h-80">
                  <img 
                    src={selectedEvent.imageUrl} 
                    alt={selectedEvent.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
                      <span className="text-sm font-semibold">
                        {eventCategories.find(cat => cat.id === selectedEvent.category)?.name}
                      </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">{selectedEvent.title}</h1>
                    <p className="text-lg opacity-90">Hosted by {selectedEvent.hostName}</p>
                  </div>
                </div>
                
                <div className="p-8">
                  <p className="text-gray-600 mb-8 text-lg leading-relaxed">{selectedEvent.description}</p>
                  
                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <Calendar className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">Date</p>
                        <p className="font-bold text-gray-800">{selectedEvent.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <Clock className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">Time</p>
                        <p className="font-bold text-gray-800">{selectedEvent.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <MapPin className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">Location</p>
                        <p className="font-bold text-gray-800">{selectedEvent.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <button className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                      <Share2 className="h-5 w-5" />
                      <span className="font-semibold">Share Event</span>
                    </button>
                    <button className="flex items-center space-x-3 px-8 py-4 bg-white/70 backdrop-blur-sm border border-gray-200 text-gray-700 rounded-2xl hover:bg-white/90 transition-all duration-300 shadow-lg">
                      <Settings className="h-5 w-5" />
                      <span className="font-semibold">Edit Event</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* RSVP Form */}
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">RSVP to This Event</h2>
                <form className="space-y-6" onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target as HTMLFormElement);
                  handleRSVP(selectedEvent.id, {
                    guestName: formData.get('name') as string,
                    email: formData.get('email') as string,
                    status: formData.get('status') as 'going' | 'maybe' | 'not-going',
                    message: formData.get('message') as string
                  });
                  (e.target as HTMLFormElement).reset();
                }}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      className="px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800 placeholder-gray-500"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      className="px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm text-gray-800 placeholder-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-4">Will you attend?</label>
                    <div className="grid md:grid-cols-3 gap-4">
                      <label className="flex items-center justify-center p-4 border-2 border-gray-200 rounded-2xl cursor-pointer hover:border-green-300 hover:bg-green-50 transition-all duration-300 has-[:checked]:border-green-500 has-[:checked]:bg-green-50">
                        <input type="radio" name="status" value="going" className="sr-only" required />
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span className="text-green-600 font-semibold">Yes, I'll be there</span>
                        </div>
                      </label>
                      <label className="flex items-center justify-center p-4 border-2 border-gray-200 rounded-2xl cursor-pointer hover:border-yellow-300 hover:bg-yellow-50 transition-all duration-300 has-[:checked]:border-yellow-500 has-[:checked]:bg-yellow-50">
                        <input type="radio" name="status" value="maybe" className="sr-only" />
                        <div className="flex items-center space-x-3">
                          <AlertCircle className="h-5 w-5 text-yellow-600" />
                          <span className="text-yellow-600 font-semibold">Maybe</span>
                        </div>
                      </label>
                      <label className="flex items-center justify-center p-4 border-2 border-gray-200 rounded-2xl cursor-pointer hover:border-red-300 hover:bg-red-50 transition-all duration-300 has-[:checked]:border-red-500 has-[:checked]:bg-red-50">
                        <input type="radio" name="status" value="not-going" className="sr-only" />
                        <div className="flex items-center space-x-3">
                          <XCircle className="h-5 w-5 text-red-600" />
                          <span className="text-red-600 font-semibold">Can't make it</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <textarea
                    name="message"
                    placeholder="Add a personal message (optional)"
                    rows={4}
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 transition-all duration-300 bg-white/70 backdrop-blur-sm resize-none text-gray-800 placeholder-gray-500"
                  />
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                  >
                    Send RSVP
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* RSVP Summary */}
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-gray-800 mb-8">RSVP Summary</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700 font-medium">Going</span>
                    </div>
                    <span className="font-bold text-green-600 text-xl">{goingCount}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-2xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                      <span className="text-gray-700 font-medium">Maybe</span>
                    </div>
                    <span className="font-bold text-yellow-600 text-xl">{maybeCount}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-2xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                      <span className="text-gray-700 font-medium">Not Going</span>
                    </div>
                    <span className="font-bold text-red-600 text-xl">{notGoingCount}</span>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-purple-600 mb-2">{goingCount}</p>
                    <p className="text-gray-600 font-medium">Total Attending</p>
                  </div>
                </div>
              </div>

              {/* Recent RSVPs */}
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-gray-800 mb-8">Recent RSVPs</h3>
                <div className="space-y-4">
                  {selectedEvent.rsvps.slice(0, 5).map((rsvp) => (
                    <div key={rsvp.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl">
                      <div className="w-12 h-12 rounded-full overflow-hidden">
                        {rsvp.avatar ? (
                          <img src={rsvp.avatar} alt={rsvp.guestName} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
                            {rsvp.guestName.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-800">{rsvp.guestName}</p>
                        <p className={`text-sm font-medium ${
                          rsvp.status === 'going' ? 'text-green-600' :
                          rsvp.status === 'maybe' ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {rsvp.status === 'going' ? 'Going' :
                           rsvp.status === 'maybe' ? 'Maybe' :
                           'Not going'}
                        </p>
                        {rsvp.message && (
                          <p className="text-xs text-gray-500 mt-1 italic">"{rsvp.message}"</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="font-sans antialiased">
      {currentPage === 'landing' && renderLandingPage()}
      {(currentPage === 'login' || currentPage === 'signup') && renderAuthForm(currentPage)}
      {currentPage === 'dashboard' && renderDashboard()}
      {currentPage === 'create-event' && renderCreateEvent()}
      {currentPage === 'event-details' && renderEventDetails()}
    </div>
  );
}

export default App;