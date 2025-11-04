import Image from "next/image"
import { Star, TrendingUp, Award } from "lucide-react"

export function HeroSection() {
  return (
    <div className="text-center py-8 lg:py-16 relative">
      {/* Logo Section */}
      <div className="flex justify-center mb-8 lg:mb-12">
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
          <div className="relative bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-2xl border border-white/50">
            <Image
              src="/udaan-logo.png"
              alt="Udaan Logo"
              width={100}
              height={100}
              className="drop-shadow-lg sm:w-[120px] sm:h-[120px] relative z-10"
            />
          </div>
        </div>
      </div>

      {/* Main Heading */}
      <div className="space-y-6 mb-8 lg:mb-12">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-balance leading-tight">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent relative">
            Udaan
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary/50 to-accent/50 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
          </span>
        </h1>

        <div className="relative">
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground text-balance max-w-4xl mx-auto leading-relaxed px-4 font-light">
            Your gateway to{" "}
            <span className="text-primary font-medium">professional opportunities</span>.
            <br className="hidden sm:block" />
            Build your career profile, showcase your skills, and{" "}
            <span className="text-accent font-medium">take flight</span> towards your dream job.
          </p>
        </div>
      </div>

      {/* Feature Pills */}
      <div className="flex flex-wrap gap-3 sm:gap-4 justify-center items-center px-4 mb-8 lg:mb-12">
        <div className="group flex items-center gap-3 bg-white/60 backdrop-blur-sm px-4 py-3 rounded-full border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="w-2 h-2 bg-gradient-to-r from-primary to-primary/70 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform"></div>
          <span className="text-sm sm:text-base text-foreground font-medium">Professional Profile Building</span>
        </div>
        
        <div className="group flex items-center gap-3 bg-white/60 backdrop-blur-sm px-4 py-3 rounded-full border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="w-2 h-2 bg-gradient-to-r from-accent to-accent/70 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform"></div>
          <span className="text-sm sm:text-base text-foreground font-medium">Smart Document Management</span>
        </div>
        
        <div className="group flex items-center gap-3 bg-white/60 backdrop-blur-sm px-4 py-3 rounded-full border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="w-2 h-2 bg-gradient-to-r from-secondary to-secondary/70 rounded-full flex-shrink-0 group-hover:scale-125 transition-transform"></div>
          <span className="text-sm sm:text-base text-foreground font-medium">Global Career Opportunities</span>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="flex flex-wrap justify-center gap-6 lg:gap-8 text-muted-foreground/80">
        <div className="flex items-center gap-2 group">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium">4.9 Rating</span>
        </div>
        
        <div className="flex items-center gap-2 group">
          <TrendingUp className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium">Growing Fast</span>
        </div>
        
        <div className="flex items-center gap-2 group">
          <Award className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium">Award Winning</span>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-4 lg:left-8 opacity-20">
        <div className="w-8 h-8 border-2 border-primary/30 rounded-lg rotate-45 animate-spin-slow"></div>
      </div>
      <div className="absolute top-1/3 right-4 lg:right-8 opacity-20">
        <div className="w-6 h-6 border-2 border-accent/30 rounded-full animate-pulse"></div>
      </div>
      <div className="absolute bottom-1/4 left-1/4 opacity-20">
        <div className="w-4 h-4 bg-secondary/30 rounded-full animate-bounce"></div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(45deg);
          }
          to {
            transform: rotate(405deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  )
}
