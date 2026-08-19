import React from 'react';
import { cn } from '../../lib/utils';
import { Heart } from 'lucide-react';
import { Link } from 'react-router';

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> { className?: string;
  logoText?: string;
  links?: { label: string; href: string }[];
  actions?: React.ReactNode;
}

export function Navbar({ className, logoText = "Nikah Yuk", links, actions, ...props }: NavbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-primary-100 bg-white/80 backdrop-blur shadow-sm shadow-primary-500/5 transition-all",
        className
      )}
      {...props}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Heart className="h-6 w-6 text-primary-600 fill-primary-600/20" />
          <span className="text-xl font-serif font-bold tracking-tight text-primary-900">{logoText}</span>
        </Link>
        
        {links && links.length > 0 && (
          <nav className="hidden md:flex gap-8 items-center text-sm font-medium">
            {links.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-slate-600 hover:text-primary-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
        
        {actions && (
          <div className="flex items-center gap-4">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}
