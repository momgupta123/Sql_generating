import { Link, useLocation } from 'react-router-dom';
import { Database, BookOpen, Code } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-105">
            <Database className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight">CipherSQL</span>
            <span className="text-xs text-muted-foreground -mt-1">Studio</span>
          </div>
        </Link>
        
        <nav className="flex items-center gap-1">
          <Link
            to="/"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === '/'
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">Assignments</span>
          </Link>
          <Link
            to="/practice"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === '/practice'
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Code className="h-4 w-4" />
            <span className="hidden sm:inline">Practice</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
