import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logoImage from "@assets/new logo with white stroke 2_1757887152291.png";

export function AppHeader() {
  const { theme, toggleTheme } = useTheme();
  const isMobile = useIsMobile();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { href: "/", label: "Today", active: location === "/" },
    { href: "/archive", label: "Archive", active: location === "/archive" },
    { href: "/resources", label: "Resources", active: location === "/resources" },
    { href: "/history", label: "History", active: location === "/history" },
    { href: "/about", label: "About", active: location === "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border header-gradient">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link 
            href="/"
            className="flex items-center space-x-3" 
            data-testid="link-home"
          >
            <img 
              src={logoImage} 
              alt="Democracy Wins! logo" 
              className="w-10 h-10"
            />
            <h1 className="text-xl font-bold text-white">Democracy Wins!</h1>
          </Link>
          
          {!isMobile && (
            <nav className="flex items-center space-x-6">
              {navigationItems.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    item.active 
                      ? 'text-white font-semibold' 
                      : 'text-white/80 hover:text-white'
                  }`}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              data-testid="button-theme-toggle"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-white" />
              ) : (
                <Sun className="w-5 h-5 text-white" />
              )}
            </Button>
            
            {isMobile && (
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                    <Menu className="w-5 h-5 text-white" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-72">
                  <div className="flex flex-col space-y-4 mt-8">
                    {navigationItems.map((item) => (
                      <Link 
                        key={item.href} 
                        href={item.href}
                        className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          item.active 
                            ? 'bg-primary text-primary-foreground' 
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                      >
                        {item.label}
                      </Link>
                    ))}
                    
                    <div className="border-t border-border pt-4">
                      <Link 
                        href="/privacy"
                        className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Privacy
                      </Link>
                      <Link 
                        href="/terms"
                        className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Terms
                      </Link>
                      <Link 
                        href="/feedback"
                        className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Feedback
                      </Link>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
