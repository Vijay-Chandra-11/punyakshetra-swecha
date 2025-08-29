import { Button } from "@/components/ui/button"
import { Scene3D } from "@/components/3d/Scene3D"
import { ArrowRight, Play, Upload } from "lucide-react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import templeHero from "@/assets/temple-hero.jpg"

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden particle-bg">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${templeHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
      </div>

      {/* 3D Scene */}
      <div className="absolute inset-0 opacity-60">
        <Scene3D autoRotate={true} temples={5} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          {/* Main Heading */}
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="temple-text block">Punyaksetra</span>
            <span className="text-primary-glow block text-4xl md:text-5xl mt-2">
              Samacharamu
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Preserving the sacred heritage of our temples through digital archives. 
            Collect, share, and explore the divine stories, architecture, and traditions 
            of our spiritual landmarks.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Link to="/explore">
              <Button variant="divine" size="xl" className="group">
                Explore Temples
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
            </Link>
            
            <Link to="/upload">
              <Button variant="glass" size="xl" className="group">
                <Upload className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                Contribute
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            {[
              { number: "1,000+", label: "Temples" },
              { number: "5,000+", label: "Images" },
              { number: "500+", label: "Videos" },
              { number: "10k+", label: "Stories" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-glow mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 floating">
        <div className="w-4 h-4 bg-primary rounded-full opacity-60" />
      </div>
      <div className="absolute top-40 right-20 floating-delayed">
        <div className="w-6 h-6 bg-secondary rounded-full opacity-40" />
      </div>
      <div className="absolute bottom-32 left-1/4 floating">
        <div className="w-3 h-3 bg-accent rounded-full opacity-70" />
      </div>
    </section>
  )
}