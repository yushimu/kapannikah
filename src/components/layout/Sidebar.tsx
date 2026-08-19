import React from 'react';
import { cn } from '../../lib/utils';
import { Link, useLocation } from 'react-router';
import { Heart, X, LogOut, LucideIcon } from 'lucide-react';
import { Button } from '../ui/Button';

export interface SidebarItem {
  icon: LucideIcon;
  label: string;
  path: string;
  dividerBefore?: boolean;
}

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> { className?: string;
  isOpen: boolean;
  onClose: () => void;
  items: SidebarItem[];
  logoText?: string;
  onLogout?: () => void;
}

export function Sidebar({ className, isOpen, onClose, items, logoText = "Nikah Yuk", onLogout, ...props }: SidebarProps) {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/dashboard' && location.pathname === '/dashboard') return true;
    if (path === '/admin' && location.pathname === '/admin') return true;
    if (path !== '/dashboard' && path !== '/admin' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside
        className={cn(
          "fixed md:sticky top-0 z-50 h-screen w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 ease-in-out shadow-xl shadow-primary-500/5 dark:shadow-none flex",
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
          className
        )}
        {...props}
      >
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-slate-200 dark:border-slate-800">
          <Link to="/" className="flex items-center gap-2 font-serif font-bold text-xl text-primary-900 dark:text-primary-100 tracking-tight">
            <Heart className="h-5 w-5 text-primary-600 dark:text-primary-400 fill-primary-600/20 dark:fill-primary-400/20" />
            <span>{logoText}</span>
          </Link>
          <button 
            className="ml-auto md:hidden text-slate-400 hover:text-primary-600 dark:hover:text-primary-400"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-auto py-6">
          <nav className="grid items-start px-4 text-sm font-medium gap-2">
            {items.map((item, idx) => (
              <React.Fragment key={item.path}>
                {item.dividerBefore && (
                  <div className="my-4 h-px bg-slate-200 dark:bg-slate-800 mx-4"></div>
                )}
                <Link
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200",
                    isActive(item.path)
                      ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 font-semibold shadow-sm shadow-primary-500/10"
                      : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-primary-600 dark:hover:text-primary-300"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </React.Fragment>
            ))}
          </nav>
        </div>
        
        {onLogout && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 shrink-0">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50"
              onClick={onLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}
