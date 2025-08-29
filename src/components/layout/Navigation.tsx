import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Upload, Home, User, Search, Settings } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/explore", label: "Explore", icon: Search },
    { path: "/login", label: "Upload", icon: Upload },
    { path: "/login", label: "Dashboard", icon: User },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-divine rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">🕉</span>
            </div>
            <span className="temple-text text-xl font-bold hidden sm:block">
              Punyaksetra Samacharamu
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link key={path} to={path}>
                <Button
                  variant={location.pathname === path ? "divine" : "ghost"}
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </Button>
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link to="/login">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>
            <Link to="https://in.linkedin.com/company/viswamai">
              <Button variant="divine" size="sm">
                Follow Us
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-primary/20 mt-2 pt-4 pb-4"
            >
              <div className="flex flex-col space-y-2">
                {navItems.map(({ path, label, icon: Icon }) => (
                  <Link key={path} to={path}>
                    <Button
                      variant={location.pathname === path ? "divine" : "ghost"}
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => setIsOpen(false)}
                    >
                      <Icon size={16} />
                      <span>{label}</span>
                    </Button>
                  </Link>
                ))}
                <div className="flex space-x-2 pt-4">
                  <Link to="/login" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link to="/register" className="flex-1">
                    <Button variant="divine" size="sm" className="w-full">
                      Join Us
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}