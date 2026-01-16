"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Wallet, TrendingUp } from "lucide-react"
import heroImage from "@/assets/hero-car.jpg"
import { useAccount, useConnect, useDisconnect } from "wagmi"
import { injected } from "wagmi/connectors"

const Hero = () => {
  const { address, isConnected } = useAccount()
  const { connect, isPending } = useConnect()
  const { disconnect } = useDisconnect()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage || "/placeholder.svg"}
          alt="Luxury car with blockchain technology"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float glow-primary" />
        <div
          className="absolute top-1/3 right-1/3 w-3 h-3 bg-secondary rounded-full animate-float glow-secondary"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-accent rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-1/4 w-2 h-2 bg-primary rounded-full animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-primary/30">
            <span className="w-2 h-2 bg-primary rounded-full animate-glow" />
            <span className="text-sm text-foreground/90">Blockchain-Powered Car Marketplace</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            Buy. Sell. Drive. Earn.
            <br />
            <span className="text-gradient">All on the Blockchain.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Trade vehicles securely with smart contracts, own digital proof of your car with NFTs, and earn rewards with
            CCT tokens.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {isConnected ? (
              <>
                <Button variant="hero" size="lg" className="text-lg px-8 py-6 h-auto" onClick={() => disconnect()}>
                  <Wallet className="w-5 h-5" />
                  Disconnect ({address?.slice(0, 6)}...{address?.slice(-4)})
                </Button>
              </>
            ) : (
              <Button
                variant="hero"
                size="lg"
                className="text-lg px-8 py-6 h-auto"
                onClick={() => connect({ connector: injected() })}
                disabled={isPending}
              >
                <Wallet className="w-5 h-5" />
                {isPending ? "Connecting..." : "Connect Wallet"}
                <ArrowRight className="w-5 h-5" />
              </Button>
            )}

            <Button variant="glass" size="lg" className="text-lg px-8 py-6 h-auto">
              <TrendingUp className="w-5 h-5" />
              Explore Marketplace
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16">
            <div className="glass p-6 rounded-2xl border border-white/10">
              <div className="text-3xl font-bold text-gradient">$50M+</div>
              <div className="text-sm text-foreground/60 mt-2">Trading Volume</div>
            </div>
            <div className="glass p-6 rounded-2xl border border-white/10">
              <div className="text-3xl font-bold text-gradient">15K+</div>
              <div className="text-sm text-foreground/60 mt-2">Active Users</div>
            </div>
            <div className="glass p-6 rounded-2xl border border-white/10">
              <div className="text-3xl font-bold text-gradient">2.5K+</div>
              <div className="text-sm text-foreground/60 mt-2">Cars Listed</div>
            </div>
            <div className="glass p-6 rounded-2xl border border-white/10">
              <div className="text-3xl font-bold text-gradient">99.9%</div>
              <div className="text-sm text-foreground/60 mt-2">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
