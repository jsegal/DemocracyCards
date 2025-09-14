import { AppHeader } from "./AppHeader";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link, useLocation } from "wouter";
import { Home, Archive, BookOpen, Clock, Info } from "lucide-react";
import blogIcon from "@assets/image_1757639468777.png";
import logoImage from "@assets/new logo with white stroke 2_1757887152291.png";
import { SiX, SiFacebook, SiInstagram, SiBluesky } from "react-icons/si";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const isMobile = useIsMobile();
  const [location] = useLocation();

  return (
    <div className="min-h-full flex flex-col">
      <AppHeader />
      
      <main className="flex-1">
        {children}
      </main>

      {/* Mobile Navigation */}
      {isMobile && (
        <nav className="fixed bottom-0 left-0 right-0 border-t border-border z-40" style={{ backgroundColor: '#061d71' }}>
          <div className="grid grid-cols-5 py-2 place-items-center">
            <Link 
              href="/"
              className={`flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400 ${
                location === '/' ? 'text-cyan-400' : 'text-white'
              }`}
              data-testid="nav-today"
              aria-current={location === '/' ? 'page' : undefined}
            >
              <Home className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Today</span>
            </Link>
            
            <Link 
              href="/blog"
              className={`flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400 ${
                location.startsWith('/blog') ? 'text-cyan-400' : 'text-white'
              }`}
              data-testid="nav-blog"
              aria-current={location.startsWith('/blog') ? 'page' : undefined}
            >
              <img 
                src={blogIcon} 
                alt="Blog" 
                className={`w-5 h-5 mb-1 transition-all duration-300 ${
                  location.startsWith('/blog') ? 'brightness-0 invert' : 'brightness-0 invert opacity-80'
                }`}
              />
              <span className="text-xs font-medium">Blog</span>
            </Link>
            
            <Link 
              href="/archive"
              className={`flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400 ${
                location === '/archive' ? 'text-cyan-400' : 'text-white'
              }`}
              data-testid="nav-archive"
              aria-current={location === '/archive' ? 'page' : undefined}
            >
              <Archive className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Archive</span>
            </Link>
            
            <Link 
              href="/resources"
              className={`flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400 ${
                location === '/resources' ? 'text-cyan-400' : 'text-white'
              }`}
              data-testid="nav-resources"
              aria-current={location === '/resources' ? 'page' : undefined}
            >
              <BookOpen className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Resources</span>
            </Link>
            
            <Link 
              href="/history"
              className={`flex flex-col items-center py-3 px-2 mx-1 rounded-xl transition-all duration-300 hover:text-cyan-400 active:text-cyan-400 focus-visible:text-cyan-400 ${
                location === '/history' ? 'text-cyan-400' : 'text-white'
              }`}
              data-testid="nav-history"
              aria-current={location === '/history' ? 'page' : undefined}
            >
              <Clock className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">History</span>
            </Link>
          </div>
        </nav>
      )}

      {/* Footer */}
      <footer className="bg-muted/30 mt-16 py-8 px-4 mb-16 md:mb-0">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
                  <Home className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground">Democracy Wins!</span>
              </div>
              <p className="text-sm text-foreground mb-3 text-center">
                "Never doubt that a small group of thoughtful, committed citizens can change the world; indeed, it's the only thing that ever has."
              </p>
              <p className="text-sm font-medium text-foreground text-center">
                Margaret Mead
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <h4 className="font-medium text-foreground mb-4 text-center">Quick Links</h4>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                <Link 
                  href="/about"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  About
                </Link>
                <Link 
                  href="/privacy"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privacy
                </Link>
                <Link 
                  href="/terms"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Terms
                </Link>
                <Link 
                  href="/disclaimer"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Disclaimer
                </Link>
                <Link 
                  href="/feedback"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Feedback
                </Link>
                <Link 
                  href="/blog"
                  className="block text-muted-foreground transition-colors"
                  style={{ 
                    color: 'rgb(156, 163, 175)',
                    transition: 'color 0.3s ease'
                  }}
                  onMouseEnter={(e) => (e.target as HTMLElement).style.color = '#06b6d4'}
                  onMouseLeave={(e) => (e.target as HTMLElement).style.color = 'rgb(156, 163, 175)'}
                  data-testid="link-blog"
                >
                  Blog
                </Link>
              </div>
            </div>
            
            <div className="flex flex-col items-center">
              <h4 className="font-medium text-foreground mb-4 text-center">Connect</h4>
              <div className="flex justify-center space-x-3">
                <a 
                  href="#" 
                  className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80 transition-colors"
                  aria-label="Twitter"
                >
                  <SiX className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80 transition-colors"
                  aria-label="Facebook"
                >
                  <SiFacebook className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80 transition-colors"
                  aria-label="Instagram"
                >
                  <SiInstagram className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80 transition-colors"
                  aria-label="Bluesky"
                >
                  <SiBluesky className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-4 text-center">
            <p className="text-xs text-muted-foreground">
              © 2024 Democracy Wins! • Empowering civic engagement through daily action.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
