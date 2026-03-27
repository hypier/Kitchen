/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Camera, 
  Image as ImageIcon, 
  Plus, 
  Edit2, 
  Trash2, 
  Utensils, 
  Box, 
  BarChart3, 
  Settings, 
  Dumbbell, 
  Zap, 
  Heart, 
  Clock, 
  Timer, 
  ArrowRight, 
  ChevronRight, 
  Lightbulb, 
  CheckCircle2, 
  Star, 
  RefreshCw,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// --- Types ---

type Goal = 'Weight Loss' | 'Muscle Gain' | 'Health' | 'Efficiency';

interface Ingredient {
  id: string;
  name: string;
  amount: string;
  status: string;
  image: string;
}

interface MealLog {
  id: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';
  time: string;
  name: string;
  kcal: number;
  image: string;
  isPlaceholder?: boolean;
}

interface Recipe {
  id: string;
  name: string;
  time: string;
  kcal: number;
  image: string;
  why: string;
  icon: React.ReactNode;
}

// --- Mock Data ---

const INITIAL_INGREDIENTS: Ingredient[] = [
  { id: '1', name: 'Tomatoes', amount: '3 units', status: 'Fresh', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: '2', name: 'Spinach', amount: '250g', status: 'Loose', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=200&h=200' },
  { id: '3', name: 'Eggs', amount: '6 pack', status: 'Large', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&q=80&w=200&h=200' },
];

const MEAL_LOGS: MealLog[] = [
  { id: '1', type: 'Breakfast', time: '08:30 AM', name: 'Avocado & Egg Toast', kcal: 420, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=400&h=300' },
  { id: '2', type: 'Lunch', time: '12:30 PM', name: 'What\'s for lunch?', kcal: 0, image: '', isPlaceholder: true },
  { id: '3', type: 'Dinner', time: '07:00 PM', name: 'Plan your evening meal', kcal: 0, image: '', isPlaceholder: true },
  { id: '4', type: 'Snacks', time: '04:15 PM', name: 'Mixed Raw Nuts (30g)', kcal: 185, image: 'https://images.unsplash.com/photo-1536591376356-9b7c5b231163?auto=format&fit=crop&q=80&w=400&h=300' },
];

const RECIPES: Recipe[] = [
  { id: '1', name: 'Tomato & Spinach Omelet', time: '15m', kcal: 320, image: 'https://images.unsplash.com/photo-1510629954389-c1e0da47d414?auto=format&fit=crop&q=80&w=600&h=800', why: 'Uses your tomatoes and eggs, fits your High Protein goal perfectly.', icon: <Lightbulb className="w-5 h-5" /> },
  { id: '2', name: 'Quick Greek Power Bowl', time: '10m', kcal: 280, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=600&h=450', why: 'High fiber content and zero-cook time. Great for your busy schedule.', icon: <CheckCircle2 className="w-5 h-5" /> },
  { id: '3', name: 'One-Pan Lemon Salmon', time: '20m', kcal: 450, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600&h=337', why: 'Uses that salmon that\'s expiring soon! Maximizes your Omega-3 intake.', icon: <Star className="w-5 h-5" /> },
];

// --- Components ---

const BottomNav = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) => {
  const tabs = [
    { id: 'fridge', label: 'Fridge', icon: Box },
    { id: 'diet', label: 'Diet', icon: Utensils },
    { id: 'stats', label: 'Stats', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 rounded-t-[48px] bg-surface-container-lowest dark:bg-stone-900 shadow-[0_-8px_40px_rgba(0,0,0,0.06)] flex justify-around items-center px-4 pb-8 pt-4">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center px-5 py-2 transition-all duration-300 ease-spring active:scale-90 ${
              isActive 
                ? 'bg-primary-container/50 text-on-primary-container rounded-[24px]' 
                : 'text-outline-variant hover:text-primary'
            }`}
          >
            <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
            <span className="font-body text-[10px] font-semibold uppercase tracking-wider mt-1">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

const Header = () => (
  <nav className="fixed top-0 w-full z-50 glass-header flex justify-between items-center px-6 py-4">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden">
        <img 
          alt="User Profile" 
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100" 
          referrerPolicy="no-referrer"
        />
      </div>
      <span className="text-2xl font-black text-on-background font-headline tracking-tight">FridgeMate</span>
    </div>
    <button className="text-primary hover:opacity-80 transition-opacity">
      <Bell className="w-7 h-7" />
    </button>
  </nav>
);

// --- Views ---

const OnboardingView = ({ onComplete }: { onComplete: () => void }) => {
  const [goal, setGoal] = useState<Goal>('Muscle Gain');
  const [time, setTime] = useState(20);
  const [needs, setNeeds] = useState(['Spicy']);

  const goals = [
    { id: 'Weight Loss', icon: Dumbbell, desc: 'Calorie-conscious, nutrient-dense recipes.', color: 'bg-primary-container' },
    { id: 'Muscle Gain', icon: Zap, desc: 'High protein meals optimized for recovery.', color: 'bg-primary', dark: true },
    { id: 'Health', icon: Heart, desc: 'Balanced nutrition for long-term vitality.', color: 'bg-secondary-container' },
    { id: 'Efficiency', icon: Clock, desc: 'Budget-friendly & quick meal prep.', color: 'bg-tertiary-container' },
  ];

  const toggleNeed = (need: string) => {
    setNeeds(prev => prev.includes(need) ? prev.filter(n => n !== need) : [...prev, need]);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="relative h-[350px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&q=80&w=1200" 
            alt="Fresh vegetables"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
        </div>
        <div className="relative z-10 h-full flex flex-col justify-end px-6 pb-12 max-w-6xl mx-auto">
          <span className="font-headline font-bold text-primary tracking-widest uppercase text-xs mb-4">Start Your Journey</span>
          <h1 className="font-headline text-5xl font-extrabold tracking-tight leading-[0.9] text-on-background">
            Personalize <br/>Your <span className="text-primary-dim">Kitchen.</span>
          </h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-32 -mt-8 relative z-20">
        <section className="mb-16">
          <header className="mb-8">
            <h2 className="font-headline text-3xl font-bold tracking-tight">What's your goal?</h2>
            <p className="text-on-surface-variant font-medium">Select the path that fits your lifestyle.</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {goals.map((g) => {
              const Icon = g.icon;
              const isSelected = goal === g.id;
              return (
                <button
                  key={g.id}
                  onClick={() => setGoal(g.id as Goal)}
                  className={`group relative flex flex-col p-8 rounded-xl border transition-all duration-300 text-left editorial-shadow active:scale-95 ${
                    isSelected 
                      ? g.dark ? 'bg-primary text-on-primary border-transparent' : `${g.color} border-transparent`
                      : 'bg-surface-container-lowest border-transparent hover:border-primary-container'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 ${isSelected ? 'bg-white/20' : g.color}`}>
                    <Icon className={isSelected ? 'text-white' : 'text-on-surface'} />
                  </div>
                  <span className="font-headline font-bold text-xl block mb-2">{g.id}</span>
                  <p className={`text-sm ${isSelected ? 'opacity-80' : 'text-on-surface-variant'}`}>{g.desc}</p>
                  {isSelected && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <section className="bg-surface-container-low p-8 md:p-12 rounded-xl">
            <div className="flex items-center gap-3 mb-8">
              <Timer className="text-primary w-8 h-8" />
              <h2 className="font-headline text-2xl font-bold tracking-tight">Time in Kitchen</h2>
            </div>
            <p className="text-on-surface-variant mb-10 font-medium">How long do you usually want to spend cooking?</p>
            <div className="flex flex-wrap gap-4">
              {[10, 20, 30, 45].map((t) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={`flex-1 min-w-[80px] py-4 rounded-lg transition-all text-center ${
                    time === t 
                      ? 'bg-primary text-on-primary shadow-lg shadow-primary/20 scale-105 ring-4 ring-primary-container/30'
                      : 'bg-surface-container-lowest border-2 border-transparent hover:border-primary'
                  }`}
                >
                  <span className="block text-2xl font-bold font-headline">{t}{t === 45 ? '+' : ''}</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">mins</span>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest p-8 md:p-12 rounded-xl editorial-shadow">
            <div className="flex items-center gap-3 mb-8">
              <Utensils className="text-primary w-8 h-8" />
              <h2 className="font-headline text-2xl font-bold tracking-tight">Taste & Needs</h2>
            </div>
            <p className="text-on-surface-variant mb-8 font-medium">Select any preferences or restrictions.</p>
            <div className="flex flex-wrap gap-3">
              {['Light & Fresh', 'Spicy', 'High Protein', 'Gluten-Free', 'Low Carb', 'Vegan'].map((need) => {
                const isSelected = needs.includes(need);
                return (
                  <button
                    key={need}
                    onClick={() => toggleNeed(need)}
                    className={`px-6 py-3 rounded-full font-semibold text-sm transition-colors flex items-center gap-2 ${
                      isSelected 
                        ? 'bg-primary-container text-on-primary-container' 
                        : 'bg-surface-container text-on-surface hover:bg-primary-container/50'
                    }`}
                  >
                    <span>{need}</span>
                    {isSelected && <X className="w-4 h-4" />}
                  </button>
                );
              })}
              <button className="px-6 py-3 rounded-full border-2 border-outline-variant/20 text-on-surface-variant font-semibold text-sm hover:bg-surface-container transition-colors flex items-center gap-1">
                <Plus className="w-4 h-4" />
                <span>Add Other</span>
              </button>
            </div>
          </section>
        </div>

        <div className="fixed bottom-0 left-0 w-full p-6 md:p-10 flex justify-center z-50 pointer-events-none">
          <div className="w-full max-w-2xl bg-white/70 backdrop-blur-xl rounded-full p-2 editorial-shadow pointer-events-auto flex items-center justify-between pl-8">
            <div className="hidden md:block">
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant">Step 1 of 3</p>
              <p className="text-sm font-semibold">Goal: {goal}</p>
            </div>
            <button 
              onClick={onComplete}
              className="bg-gradient-to-r from-primary to-primary-dim text-on-primary px-10 py-5 rounded-full font-headline font-extrabold tracking-tight text-lg flex items-center gap-3 shadow-xl shadow-primary/30 hover:shadow-primary/40 active:scale-95 transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

const FridgeView = ({ onGenerate }: { onGenerate: () => void }) => {
  const [analyzing, setAnalyzing] = useState(true);
  const [items, setItems] = useState<Ingredient[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnalyzing(false);
      setItems(INITIAL_INGREDIENTS);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="flex-grow pt-24 pb-32 px-6 max-w-2xl mx-auto w-full">
      <section className="mb-12">
        <div className="relative group">
          <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-surface-container-low shadow-sm">
            <img 
              className="w-full h-full object-cover opacity-90" 
              src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" 
              alt="Inside of fridge"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center p-8">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 flex flex-col items-center gap-4 text-center">
                <button className="w-20 h-20 bg-primary-gradient rounded-full flex items-center justify-center text-on-primary shadow-xl scale-100 active:scale-95 transition-transform">
                  <Camera className="w-10 h-10 fill-current" />
                </button>
                <div className="text-white">
                  <h2 className="font-headline text-xl font-bold">Scan Your Fridge</h2>
                  <p className="text-sm opacity-80 font-medium">Let AI identify your ingredients</p>
                </div>
              </div>
            </div>
          </div>
          <button className="absolute -bottom-6 right-6 bg-surface-container-lowest text-on-surface px-6 py-4 rounded-full shadow-lg flex items-center gap-2 hover:bg-surface-container-low transition-colors active:scale-95">
            <ImageIcon className="w-5 h-5 text-primary" />
            <span className="font-semibold text-sm">Upload Gallery</span>
          </button>
        </div>
      </section>

      <AnimatePresence>
        {analyzing && (
          <motion.section 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mb-10 flex items-center justify-center"
          >
            <div className="bg-surface-container-low rounded-lg px-6 py-4 flex items-center gap-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]"></div>
              </div>
              <p className="text-on-surface-variant font-medium text-sm">Analyzing ingredients...</p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-on-surface-variant font-bold uppercase tracking-widest text-xs">AI Detection</span>
            <h3 className="text-3xl font-headline font-extrabold text-on-surface">Recognized Items</h3>
          </div>
          <button className="flex items-center gap-1 text-primary font-bold text-sm bg-primary-container/30 px-4 py-2 rounded-full active:scale-95 transition-transform">
            <Plus className="w-5 h-5" />
            <span>Manual Add</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {items.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-5 bg-surface-container-low rounded-lg group hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface-container-highest">
                  <img className="w-full h-full object-cover" src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold text-on-surface">{item.name}</p>
                  <p className="text-xs text-on-surface-variant font-medium">{item.amount} • {item.status}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                <button className="p-2 hover:text-primary transition-colors"><Edit2 className="w-5 h-5" /></button>
                <button className="p-2 hover:text-error transition-colors"><Trash2 className="w-5 h-5" /></button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {!analyzing && (
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 mb-8"
        >
          <button 
            onClick={onGenerate}
            className="w-full bg-primary-gradient py-6 rounded-xl text-on-primary-fixed font-bold text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-3 active:scale-95 transition-all"
          >
            <Utensils className="w-6 h-6 fill-current" />
            Generate Recipes
          </button>
          <p className="text-center mt-4 text-on-surface-variant text-sm font-medium">
            AI will suggest meals based on <span className="text-primary font-bold">{items.length} items</span> detected.
          </p>
        </motion.section>
      )}
    </main>
  );
};

const DietView = () => {
  return (
    <main className="pt-24 px-6 max-w-5xl mx-auto space-y-12 pb-32">
      <section className="space-y-8">
        <header>
          <p className="font-body text-on-surface-variant uppercase tracking-widest text-xs mb-2">Today's Progress</p>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">Fueling Vitality.</h2>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-[0_-8px_40px_rgba(0,0,0,0.03)] border border-outline-variant/5">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle className="text-surface-container-highest" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" stroke-width="12"></circle>
                <circle cx="96" cy="96" fill="transparent" r="88" stroke="url(#primaryGradient)" strokeDasharray="552.92" strokeDashoffset="221.16" strokeLinecap="round" strokeWidth="12"></circle>
                <defs>
                  <linearGradient id="primaryGradient" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#006b1b"></stop>
                    <stop offset="100%" stopColor="#91f78e"></stop>
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-headline text-4xl font-extrabold">1,200</span>
                <span className="font-body text-on-surface-variant text-sm uppercase tracking-wider">/ 2,000 kcal</span>
              </div>
            </div>
            <div className="flex-1 w-full space-y-6">
              {[
                { label: 'Proteins', current: 68, target: 150, color: 'bg-primary' },
                { label: 'Carbs', current: 112, target: 220, color: 'bg-tertiary' },
                { label: 'Fats', current: 42, target: 70, color: 'bg-error-container' },
              ].map((macro) => (
                <div key={macro.label} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-lg">{macro.label}</span>
                    <span className="text-on-surface-variant text-sm">{macro.current}g / {macro.target}g</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                    <div className={`h-full ${macro.color} rounded-full`} style={{ width: `${(macro.current / macro.target) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-secondary-container rounded-xl p-8 flex flex-col justify-between overflow-hidden relative group">
            <div className="relative z-10">
              <Lightbulb className="text-on-secondary-container w-8 h-8 mb-4 fill-current" />
              <h3 className="font-headline text-2xl font-bold leading-tight text-on-secondary-container">Dinner Suggestion</h3>
              <p className="text-on-secondary-container/80 mt-2 text-sm leading-relaxed">Based on your fridge contents, you could have <strong>Lemon Herb Salmon</strong> with Asparagus.</p>
            </div>
            <button className="relative z-10 mt-6 bg-on-secondary-container text-surface-container-lowest px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2">
              View Recipe
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="absolute -right-8 -bottom-8 opacity-20 group-hover:scale-110 transition-transform duration-700">
              <Utensils className="w-[120px] h-[120px]" />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-10">
        <div className="flex justify-between items-end">
          <h3 className="font-headline text-3xl font-bold">Meal Logs</h3>
          <button className="text-primary font-bold flex items-center gap-1 group">
            Weekly View
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
        <div className="space-y-6">
          {MEAL_LOGS.map((log) => (
            <div key={log.id} className="flex gap-4 md:gap-8 group">
              <div className="flex flex-col items-center pt-2">
                <div className={`w-4 h-4 rounded-full border-4 ${log.isPlaceholder ? 'border-surface-container-highest' : 'border-primary bg-background ring-4 ring-primary/10'}`}></div>
                {log.type !== 'Snacks' && <div className="w-0.5 flex-1 bg-surface-container-high my-2"></div>}
              </div>
              <div className="flex-1 pb-8">
                {log.isPlaceholder ? (
                  <div className="flex items-center justify-between bg-surface-container-lowest p-6 rounded-xl border border-dashed border-outline-variant/30 hover:bg-surface-container-low transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center">
                        <Utensils className="w-6 h-6 text-outline" />
                      </div>
                      <div>
                        <p className="font-body text-on-surface-variant text-xs uppercase tracking-widest mb-1">{log.type} • {log.time}</p>
                        <h4 className="text-lg font-bold text-outline">{log.name}</h4>
                      </div>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center hover:scale-110 active:scale-95 transition-transform">
                      <Plus className="w-6 h-6" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row gap-6 bg-surface-container-low p-2 rounded-xl border border-transparent hover:border-primary/10 transition-colors">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden shrink-0">
                      <img alt={log.name} className="w-full h-full object-cover" src={log.image} referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center pr-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-body text-on-surface-variant text-xs uppercase tracking-widest mb-1">{log.type} • {log.time}</p>
                          <h4 className="text-xl font-bold">{log.name}</h4>
                        </div>
                        <span className="text-primary font-black text-xl">{log.kcal} <span className="text-xs text-on-surface-variant font-medium uppercase tracking-tighter">kcal</span></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

const RecipesView = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="fixed top-0 w-full z-50 bg-stone-50/70 backdrop-blur-xl flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-surface-container rounded-full transition-colors">
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
          <h1 className="text-2xl font-black text-stone-900 font-headline tracking-tight">FridgeMate</h1>
        </div>
        <button className="text-primary hover:opacity-80 transition-opacity">
          <Bell className="w-6 h-6" />
        </button>
      </header>

      <main className="pt-24 px-6 max-w-2xl mx-auto">
        <section className="mb-12">
          <h2 className="text-[3.5rem] font-headline font-extrabold leading-[1.1] tracking-tight text-on-background mb-4">
            Fresh <span className="text-primary italic">Picks</span>
          </h2>
          <p className="text-on-surface-variant text-lg max-w-md">
            Based on your fridge and 20-min preference, we've curated these perfect matches.
          </p>
        </section>

        <div className="mb-8 p-6 bg-surface-container-low rounded-xl flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant font-body">Current Goal</span>
            <span className="font-bold text-primary flex items-center gap-2">
              <Timer className="w-4 h-4" /> Under 20 mins • High Protein
            </span>
          </div>
          <button className="bg-surface-container-high text-on-primary-fixed px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-all">
            Refine Preferences
          </button>
        </div>

        <div className="space-y-12">
          {RECIPES.map((recipe) => (
            <div key={recipe.id} className="group relative">
              <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-surface-container-low">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src={recipe.image} 
                  alt={recipe.name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-white/90 backdrop-blur-md text-primary text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {recipe.time}
                  </span>
                  <span className="bg-white/90 backdrop-blur-md text-on-surface text-xs font-bold px-3 py-1 rounded-full">
                    {recipe.kcal} kcal
                  </span>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <h3 className="text-3xl font-headline font-bold text-on-background leading-tight">{recipe.name}</h3>
                <div className="flex items-start gap-3 p-4 bg-primary-container/30 rounded-lg border-l-4 border-primary">
                  <div className="text-primary mt-1">{recipe.icon}</div>
                  <p className="text-sm text-on-primary-container font-medium">
                    <span className="font-bold">Why this works:</span> {recipe.why}
                  </p>
                </div>
                <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary-container py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all active:scale-[0.98]">
                  View Recipe
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="py-16 text-center">
          <p className="text-on-surface-variant font-medium mb-4">Don't see what you like?</p>
          <button className="text-primary font-bold text-lg hover:underline flex items-center justify-center gap-2 mx-auto">
            <RefreshCw className="w-5 h-5" /> Show more suggestions
          </button>
        </div>
      </main>
    </div>
  );
};

// --- Stats View ---

const StatsView = () => {
  const data = [
    { name: 'Mon', kcal: 1850 },
    { name: 'Tue', kcal: 2100 },
    { name: 'Wed', kcal: 1950 },
    { name: 'Thu', kcal: 2200 },
    { name: 'Fri', kcal: 1800 },
    { name: 'Sat', kcal: 2400 },
    { name: 'Sun', kcal: 2000 },
  ];

  const macroData = [
    { name: 'Proteins', value: 30, color: '#006b1b' },
    { name: 'Carbs', value: 50, color: '#00656f' },
    { name: 'Fats', value: 20, color: '#b02500' },
  ];

  return (
    <main className="pt-24 px-6 max-w-5xl mx-auto space-y-12 pb-32">
      <section className="space-y-8">
        <header>
          <p className="font-body text-on-surface-variant uppercase tracking-widest text-xs mb-2">Performance</p>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight">Your Vitality <span className="text-primary italic">Metrics</span></h2>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Calorie Trend */}
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-8 shadow-[0_-8px_40px_rgba(0,0,0,0.03)] border border-outline-variant/5">
            <h3 className="font-headline text-xl font-bold mb-6">Weekly Calorie Intake</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorKcal" x1="0" y1="0" x2="0" y2="100%">
                      <stop offset="5%" stopColor="#006b1b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#006b1b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eae7e7" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#5c5b5b', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="kcal" 
                    stroke="#006b1b" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorKcal)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Macro Distribution */}
          <div className="lg:col-span-4 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-headline text-xl font-bold mb-2">Macro Balance</h3>
              <p className="text-sm text-on-surface-variant mb-6">Average distribution this week</p>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={macroData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {macroData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {macroData.map((m) => (
                <div key={m.name} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: m.color }}></div>
                    <span className="text-sm font-medium">{m.name}</span>
                  </div>
                  <span className="text-sm font-bold">{m.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Insights Bento */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-primary-container/30 p-8 rounded-xl space-y-4">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary">
            <Utensils className="w-6 h-6" />
          </div>
          <h4 className="font-headline text-lg font-bold">Waste Reduced</h4>
          <p className="text-3xl font-black text-primary">2.4 kg</p>
          <p className="text-sm text-on-primary-container font-medium">You saved 15% more food than last week.</p>
        </div>

        <div className="bg-secondary-container/30 p-8 rounded-xl space-y-4">
          <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-on-secondary">
            <Heart className="w-6 h-6" />
          </div>
          <h4 className="font-headline text-lg font-bold">Health Score</h4>
          <p className="text-3xl font-black text-secondary">88/100</p>
          <p className="text-sm text-on-secondary-container font-medium">Your nutrient density is in the top 5%.</p>
        </div>

        <div className="bg-tertiary-container/30 p-8 rounded-xl space-y-4">
          <div className="w-12 h-12 rounded-full bg-tertiary flex items-center justify-center text-on-tertiary">
            <Zap className="w-6 h-6" />
          </div>
          <h4 className="font-headline text-lg font-bold">Protein Goal</h4>
          <p className="text-3xl font-black text-tertiary">6/7 Days</p>
          <p className="text-sm text-on-tertiary-container font-medium">Almost a perfect week for muscle recovery!</p>
        </div>
      </section>
    </main>
  );
};

// --- Settings View ---

const SettingsView = () => {
  const sections = [
    {
      title: 'Profile',
      items: [
        { label: 'Personal Information', icon: Settings, desc: 'Update your name, email, and bio' },
        { label: 'Account Security', icon: CheckCircle2, desc: 'Change password and 2FA' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { label: 'Dietary Goals', icon: Utensils, desc: 'Muscle Gain, Weight Loss, etc.' },
        { label: 'Kitchen Time', icon: Timer, desc: 'Preferred cooking duration' },
        { label: 'Allergies & Needs', icon: Heart, desc: 'Manage restrictions' },
      ]
    },
    {
      title: 'Notifications',
      items: [
        { label: 'Fridge Reminders', icon: Bell, desc: 'Get alerts for expiring items', toggle: true },
        { label: 'Meal Suggestions', icon: Lightbulb, desc: 'Daily recipe inspirations', toggle: true },
      ]
    }
  ];

  return (
    <main className="pt-24 px-6 max-w-3xl mx-auto space-y-12 pb-32">
      <header>
        <p className="font-body text-on-surface-variant uppercase tracking-widest text-xs mb-2">Configuration</p>
        <h2 className="font-headline text-4xl font-extrabold tracking-tight">Settings</h2>
      </header>

      <div className="space-y-10">
        {sections.map((section) => (
          <div key={section.title} className="space-y-4">
            <h3 className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant px-2">{section.title}</h3>
            <div className="bg-surface-container-low rounded-xl overflow-hidden">
              {section.items.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button 
                    key={item.label}
                    className={`w-full flex items-center justify-between p-6 text-left hover:bg-surface-container transition-colors ${idx !== section.items.length - 1 ? 'border-b border-outline-variant/10' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{item.label}</p>
                        <p className="text-xs text-on-surface-variant">{item.desc}</p>
                      </div>
                    </div>
                    {item.toggle ? (
                      <div className="w-12 h-6 bg-primary rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-outline-variant" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <button className="w-full py-4 rounded-xl border-2 border-error/20 text-error font-bold hover:bg-error/5 transition-colors">
          Sign Out
        </button>
      </div>
    </main>
  );
};

// --- Main App ---

export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState('fridge');
  const [showRecipes, setShowRecipes] = useState(false);

  if (!onboarded) {
    return <OnboardingView onComplete={() => setOnboarded(true)} />;
  }

  if (showRecipes) {
    return <RecipesView onBack={() => setShowRecipes(false)} />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="flex-grow"
        >
          {activeTab === 'fridge' && <FridgeView onGenerate={() => setShowRecipes(true)} />}
          {activeTab === 'diet' && <DietView />}
          {activeTab === 'stats' && <StatsView />}
          {activeTab === 'settings' && <SettingsView />}
        </motion.div>
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
