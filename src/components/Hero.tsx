import { Button } from "@/components/ui/button";
import { Plane, MapPin, Globe } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero = ({ onGetStarted }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Travel destinations with hot air balloons over mountains and ocean" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-accent/80" />
      </div>

      {/* Floating Icons Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Plane className="absolute top-20 left-10 text-white/20 w-12 h-12 animate-float" style={{ animationDelay: '0s' }} />
        <MapPin className="absolute top-40 right-20 text-white/20 w-10 h-10 animate-float" style={{ animationDelay: '1s' }} />
        <Globe className="absolute bottom-32 left-1/4 text-white/20 w-14 h-14 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Your Journey,
          <br />
          <span className="bg-gradient-to-r from-secondary to-white bg-clip-text text-transparent">
            Perfectly Optimized
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
          AI-powered travel planning that creates personalized itineraries tailored to your preferences, 
          budget, and time. Explore the world smarter.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <Button 
            size="lg" 
            variant="hero"
            onClick={onGetStarted}
            className="text-lg px-8 py-6 shadow-strong hover:shadow-[0_10px_40px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-105"
          >
            <MapPin className="mr-2 h-5 w-5" />
            Plan Your Journey
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-300"
          >
            <Globe className="mr-2 h-5 w-5" />
            Explore Features
          </Button>
        </div>

        {/* Feature Pills */}
        <div className="mt-12 flex flex-wrap gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
          {['Multi-destination', 'AI-Optimized', 'Budget-Friendly', 'Real-time Updates'].map((feature) => (
            <span 
              key={feature}
              className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm border border-white/20"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
