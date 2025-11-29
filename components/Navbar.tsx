import React from 'react';
import { Menu, Bell, Search, UserCircle, LogOut } from 'lucide-react';

interface NavbarProps {
  toggleSidebar: () => void;
  onLogout: () => void;
  user: { name: string; email: string } | null;
}

export const Navbar: React.FC<NavbarProps> = ({ toggleSidebar, onLogout, user }) => {
  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
          <Menu size={24} />
        </button>
        
        {/* Global Search Mock */}
        <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-2 w-64 lg:w-96 border border-transparent focus-within:bg-white focus-within:border-blue-500 transition-all">
          <Search size={18} className="text-slate-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search candidates, jobs, or tasks..." 
            className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-900">{user?.name || 'User'}</p>
            <p className="text-xs text-slate-500">Talent Acquisition</p>
          </div>
          <div className="relative group">
            <button className="p-1 rounded-full hover:bg-slate-100 transition-colors">
              <UserCircle size={32} className="text-slate-300" />
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden hidden group-hover:block hover:block origin-top-right transition-all z-50">
              <div className="p-3 border-b border-slate-100 sm:hidden">
                 <p className="font-bold text-slate-900">{user?.name}</p>
                 <p className="text-xs text-slate-500">{user?.email}</p>
              </div>
              <button 
                onClick={onLogout}
                className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};