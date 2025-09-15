import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { HelmetProvider } from "react-helmet-async";
import { useEffect } from "react";

// Public pages
import Today from "@/pages/today";
import Archive from "@/pages/archive";
import Resources from "@/pages/resources";
import History from "@/pages/history";
import Blog from "@/pages/blog";
import BlogPostSignMaking from "@/pages/blog-post-sign-making";
import BlogPostStickers from "@/pages/blog-post-stickers";
import BlogPostBlueDot from "@/pages/blog-post-blue-dot";
import BlogPostPrintSigns from "@/pages/blog-post-print-signs";
import BlogPostPodcastLaunch from "@/pages/blog-post-podcast-launch";
import BlogPostOpEd from "@/pages/blog-post-op-ed";
import Share from "@/pages/share";
import DownloadCSV from "@/pages/download-csv";
import About from "@/pages/about";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import Disclaimer from "@/pages/disclaimer";
import Feedback from "@/pages/feedback";
import CardPermalink from "@/pages/card-permalink";

// Admin pages
import AdminLogin from "@/pages/admin/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminCards from "@/pages/admin/cards";
import AdminResources from "@/pages/admin/resources";
import AdminSettings from "@/pages/admin/settings";
import AdminVerify2FA from "@/pages/admin/verify-2fa";
import AdminVerifyCards from "@/pages/admin/verify-cards";

import NotFound from "@/pages/not-found";

// ScrollReset component to handle scroll-to-top on route changes
function ScrollReset() {
  const [location] = useLocation();
  
  useEffect(() => {
    // Disable browser scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    // Find the scroll container and reset its scroll position
    const container = document.querySelector('[data-scroll-container]') || 
                     document.scrollingElement || 
                     document.documentElement;
    
    if (container) {
      // Use requestAnimationFrame to ensure DOM is ready
      requestAnimationFrame(() => {
        (container as HTMLElement).scrollTo({ top: 0, left: 0, behavior: 'auto' });
        // Backup timeout to handle any async scroll restoration
        setTimeout(() => {
          (container as HTMLElement).scrollTo({ top: 0, left: 0, behavior: 'auto' });
        }, 0);
      });
    }
  }, [location]);
  
  return null;
}

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={Today} />
      <Route path="/archive" component={Archive} />
      <Route path="/resources" component={Resources} />
      <Route path="/history" component={History} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/activism-by-artwork" component={BlogPostSignMaking} />
      <Route path="/blog/stick-up-for-your-rights" component={BlogPostStickers} />
      <Route path="/blog/shine-bright-blue-dot" component={BlogPostBlueDot} />
      <Route path="/blog/print-protest-signs" component={BlogPostPrintSigns} />
      <Route path="/blog/launch-podcast-or-video" component={BlogPostPodcastLaunch} />
      <Route path="/blog/submit-op-ed-or-letter" component={BlogPostOpEd} />
      <Route path="/share" component={Share} />
      <Route path="/download-csv" component={DownloadCSV} />
      <Route path="/about" component={About} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/disclaimer" component={Disclaimer} />
      <Route path="/feedback" component={Feedback} />
      <Route path="/card/:date" component={CardPermalink} />
      <Route path="/card/id/:id" component={CardPermalink} />
      
      {/* Admin routes */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/verify-2fa" component={AdminVerify2FA} />
      <Route path="/admin/cards" component={AdminCards} />
      <Route path="/admin/resources" component={AdminResources} />
      <Route path="/admin/settings" component={AdminSettings} />
      <Route path="/admin/verify-cards" component={AdminVerifyCards} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <ThemeProvider>
          <TooltipProvider>
            <Toaster />
            <ScrollReset />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
