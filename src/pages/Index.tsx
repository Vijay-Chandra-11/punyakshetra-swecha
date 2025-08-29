import { Navigation } from "@/components/layout/Navigation"
import { HeroSection } from "@/components/sections/HeroSection"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Video, FileText, Users, Globe, Heart, ArrowRight, Star } from "lucide-react"
import { Link } from "react-router-dom"

const Index = () => {
  const features = [
    {
      icon: Camera,
      title: "Visual Archive",
      description: "Upload and explore high-quality images of temple architecture, sculptures, and sacred art"
    },
    {
      icon: Video,
      title: "Live Ceremonies",
      description: "Share video content of rituals, festivals, and spiritual practices"
    },
    {
      icon: FileText,
      title: "Sacred Stories",
      description: "Document legends, history, and personal spiritual experiences"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Connect with devotees and scholars from around the world"
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Accessible digital preservation for future generations"
    },
    {
      icon: Heart,
      title: "Cultural Heritage",
      description: "Preserve and celebrate our rich spiritual traditions"
    }
  ]

  const stats = [
    { number: "500+", label: "Temples Documented" },
    { number: "10,000+", label: "Images Archived" },
    { number: "1,000+", label: "Videos Shared" },
    { number: "5,000+", label: "Stories Collected" }
  ]

  const testimonials = [
    {
      name: "Dr. Rajesh Gupta",
      role: "Temple Historian",
      content: "This platform is revolutionizing how we preserve our temple heritage. The community contributions are invaluable.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Devotee & Contributor",
      content: "I love sharing my temple visits here. It's wonderful to see our traditions being preserved digitally.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold temple-text mb-6">Preserve Sacred Heritage</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our platform empowers communities to document and share the rich cultural and spiritual heritage of temples across the world
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full bg-card/60 backdrop-blur-sm border-primary/20 hover:shadow-divine transition-all group">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold temple-text mb-16">Growing Community Impact</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary-glow mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold temple-text mb-6">Community Voices</h2>
            <p className="text-xl text-muted-foreground">
              Hear from our contributors and scholars
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="bg-card/60 backdrop-blur-sm border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {Array.from({ length: testimonial.rating }, (_, i) => (
                        <Star key={i} className="h-5 w-5 text-primary fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">
                      "{testimonial.content}"
                    </p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-divine relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Join the Sacred Archive
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Be part of preserving our spiritual heritage for future generations. 
              Start contributing today and help build the world's largest temple archive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button variant="secondary" size="xl" className="group">
                  Get Started Now
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link to="/explore">
                <Button variant="glass" size="xl">
                  Explore Archive
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-primary/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-divine rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">🕉</span>
                </div>
                <span className="temple-text text-xl font-bold">
                  Punyaksetra Samacharamu
                </span>
              </div>
              <p className="text-muted-foreground mb-4">
                Preserving the sacred heritage of our temples through digital archives for future generations.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link to="/explore" className="block text-muted-foreground hover:text-primary">Explore</Link>
                <Link to="/upload" className="block text-muted-foreground hover:text-primary">Contribute</Link>
                <Link to="/about" className="block text-muted-foreground hover:text-primary">About</Link>
                <Link to="/contact" className="block text-muted-foreground hover:text-primary">Contact</Link>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <div className="space-y-2">
                <Link to="/guidelines" className="block text-muted-foreground hover:text-primary">Guidelines</Link>
                <Link to="/help" className="block text-muted-foreground hover:text-primary">Help</Link>
                <Link to="/privacy" className="block text-muted-foreground hover:text-primary">Privacy</Link>
                <Link to="/terms" className="block text-muted-foreground hover:text-primary">Terms</Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary/20 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Punyaksetra Samacharamu. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
