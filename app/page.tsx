"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LoginForm } from "@/components/auth/login-form"
import { RegisterForm } from "@/components/auth/register-form"
import { HeroSection } from "@/components/auth/hero-section"
import { ChevronDown, Sparkles, Shield, Users, Globe } from "lucide-react"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/10" />
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-accent/40 rounded-full animate-float animation-delay-1000" />
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-secondary/20 rounded-full animate-float animation-delay-2000" />
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-primary/25 rounded-full animate-float animation-delay-3000" />
      </div>

      <div className="container mx-auto px-4 py-6 lg:py-8 min-h-screen flex flex-col">
        {/* Hero Section */}
        <div className="animate-fade-in-up">
          <HeroSection />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center mt-8 lg:mt-16 xl:mt-20">
          <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Left Side - Features */}
            <div className="hidden lg:block space-y-8 animate-fade-in-left">
              <div className="space-y-6">
                <h2 className="text-2xl xl:text-3xl font-bold text-foreground mb-8">
                  Why Choose <span className="text-primary">Udaan</span>?
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                    <div className="mt-1 p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Smart Profile Building</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        AI-powered suggestions to create compelling professional profiles that stand out to employers.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                    <div className="mt-1 p-2 bg-accent/10 rounded-xl group-hover:bg-accent/20 transition-colors">
                      <Shield className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Secure & Private</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Your personal information is protected with enterprise-grade security and privacy controls.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                    <div className="mt-1 p-2 bg-secondary/10 rounded-xl group-hover:bg-secondary/20 transition-colors">
                      <Users className="w-5 h-5 text-secondary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Global Network</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Connect with employers and opportunities from around the world in one platform.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300">
                    <div className="mt-1 p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                      <Globe className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Real-time Matching</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Get instant notifications for jobs that match your skills and career aspirations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">10K+</div>
                  <div className="text-xs text-muted-foreground">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">500+</div>
                  <div className="text-xs text-muted-foreground">Companies</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary-foreground">95%</div>
                  <div className="text-xs text-muted-foreground">Success Rate</div>
                </div>
              </div>
            </div>

            {/* Right Side - Auth Form */}
            <div className="w-full max-w-lg mx-auto lg:mx-0 animate-fade-in-up animation-delay-300">
              <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1">
                <CardContent className="p-6 sm:p-8 lg:p-10">
                  {/* Tab Switcher */}
                  <div className="flex mb-6 sm:mb-8 bg-muted/30 rounded-2xl p-1.5 backdrop-blur-sm border border-border/20">
                    <Button
                      variant="ghost"
                      className={`flex-1 h-12 font-medium transition-all duration-300 rounded-xl ${
                        isLogin
                          ? "bg-white text-primary shadow-lg hover:bg-white/90 transform scale-[0.98]"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/30"
                      }`}
                      onClick={() => setIsLogin(true)}
                    >
                      <span className="relative">
                        Login
                        {isLogin && (
                          <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                        )}
                      </span>
                    </Button>
                    <Button
                      variant="ghost"
                      className={`flex-1 h-12 font-medium transition-all duration-300 rounded-xl ${
                        !isLogin
                          ? "bg-white text-primary shadow-lg hover:bg-white/90 transform scale-[0.98]"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/30"
                      }`}
                      onClick={() => setIsLogin(false)}
                    >
                      <span className="relative">
                        Register
                        {!isLogin && (
                          <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                        )}
                      </span>
                    </Button>
                  </div>

                  {/* Form Content */}
                  <div 
                    key={isLogin ? 'login' : 'register'} 
                    className="animate-fade-in-up"
                  >
                    {isLogin ? <LoginForm /> : <RegisterForm />}
                  </div>
                </CardContent>
              </Card>

              {/* Mobile Features (visible only on mobile) */}
              <div className="lg:hidden mt-8 space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Trusted by professionals worldwide</h3>
                  <div className="flex justify-center gap-8 text-sm text-muted-foreground">
                    <div>
                      <div className="font-bold text-primary">10K+</div>
                      <div>Users</div>
                    </div>
                    <div>
                      <div className="font-bold text-accent">500+</div>
                      <div>Companies</div>
                    </div>
                    <div>
                      <div className="font-bold text-secondary-foreground">95%</div>
                      <div>Success</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden lg:flex justify-center mt-8 animate-bounce">
          <ChevronDown className="w-5 h-5 text-muted-foreground/50" />
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        .animate-fade-in-left {
          animation: fade-in-left 0.8s ease-out forwards;
        }
        .animation-delay-300 {
          animation-delay: 0.3s;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-3000 {
          animation-delay: 3s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </div>
  )
}
