import React from 'react';
import { Home, Scissors, Layers, Calendar } from 'lucide-react';
import { Tab } from '../types';

interface NavigationProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentTab, onTabChange }) => {
  const navItems = [
    { id: Tab.HOME, icon: Home, label: 'Inicio' },
    { id: Tab.SERVICES, icon: Scissors, label: 'Servicios' },
    { id: Tab.GALLERY, icon: Layers, label: 'Galería' },
    { id: Tab.BOOKING, icon: Calendar, label: 'Reservar' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 pointer-events-none">
      <div className="glass max-w-md mx-auto rounded-3xl flex justify-around items-center p-2 pointer-events-auto shadow-2xl shadow-black/50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 w-full ${
                isActive ? 'text-white bg-white/10' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] mt-1 font-medium ${isActive ? 'opacity-100' : 'opacity-0 hidden'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};