import { Button } from "@/components/ui/button";
import { Wallet, Menu } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
              <span className="text-xl font-bold">C</span>
            </div>
            <span className="text-xl font-bold text-gradient">CarChain</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-foreground/80 hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#token" className="text-foreground/80 hover:text-foreground transition-colors">
              Token
            </a>
            <a href="#how-it-works" className="text-foreground/80 hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#marketplace" className="text-foreground/80 hover:text-foreground transition-colors">
              Marketplace
            </a>
          </div>

          {/* Wallet Connect Button */}
          <div className="hidden md:block">
            <Button variant="hero" size="lg">
              <Wallet className="w-4 h-4" />
              Connect Wallet
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg glass"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in">
            <a href="#features" className="block text-foreground/80 hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#token" className="block text-foreground/80 hover:text-foreground transition-colors">
              Token
            </a>
            <a href="#how-it-works" className="block text-foreground/80 hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#marketplace" className="block text-foreground/80 hover:text-foreground transition-colors">
              Marketplace
            </a>
            <Button variant="hero" className="w-full">
              <Wallet className="w-4 h-4" />
              Connect Wallet
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
