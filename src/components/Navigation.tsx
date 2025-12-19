import { Link, useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="border-b border-border/60 bg-card/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-80">
            <Activity className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold text-foreground">Смарагд Care</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/">
              <Button variant={location.pathname === '/' ? 'default' : 'ghost'}>
                Головна
              </Button>
            </Link>
            <Link to="/patients">
              <Button variant={location.pathname.startsWith('/patients') ? 'default' : 'ghost'}>
                Пацієнти
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}


