import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { ReactNode, useEffect, useLayoutEffect } from "react";

interface BlogPostTemplateProps {
  heroImage: string;
  heroImageAlt: string;
  title: ReactNode;
  hookParagraph: string;
  description: string;
  children: ReactNode;
  dataTestId?: string;
}

export function BlogPostTemplate({ 
  heroImage, 
  heroImageAlt, 
  title, 
  hookParagraph, 
  description, 
  children,
  dataTestId = "blog-post"
}: BlogPostTemplateProps) {
  useEffect(() => {
    // Disable browser scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    // Scroll to top immediately before browser paint
    window.scrollTo(0, 0);
    
    // Also set a timeout to handle any async scroll restoration
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <AppLayout>
      {/* Anchor for top of page */}
      <div id="top" />
      
      {/* Hero Image at very top */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img 
          src={heroImage}
          alt={heroImageAlt}
          className="absolute inset-0 w-full h-full object-cover filter brightness-[1.15] contrast-105 saturate-110"
          data-testid={`img-hero-${dataTestId}`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent"></div>
      </section>

      {/* Navigation back to blog - below hero image */}
      <section className="bg-white border-b">
        <div className="container mx-auto max-w-4xl px-4 py-4">
          <Link 
            href="/blog"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors"
            data-testid="link-back-to-blog"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Stories of Impact
          </Link>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-8 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="px-2">
            {/* Title */}
            <header className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="text-article-title">
                {title}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed font-medium mb-4">
                {hookParagraph}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {description}
              </p>
            </header>

            {/* Article Content - passed as children */}
            <div className="max-w-none px-2">
              {children}
            </div>
          </div>
        </div>
      </article>

      {/* Navigation back to blog - bottom */}
      <section className="bg-gray-50 border-t">
        <div className="container mx-auto max-w-4xl px-4 py-6">
          <Link 
            href="/blog"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors"
            data-testid="link-back-to-blog-bottom"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Stories of Impact
          </Link>
        </div>
      </section>
    </AppLayout>
  );
}