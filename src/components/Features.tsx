import { Shield, Coins, Wallet, FileCheck, TrendingUp, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "Smart Contract Security",
    description: "Every transaction protected by audited blockchain smart contracts with trustless escrow.",
    gradient: "from-primary to-primary/50",
  },
  {
    icon: Coins,
    title: "CCT Token Rewards",
    description: "Earn CCT tokens for listings, sales, and participation. Stake for passive income.",
    gradient: "from-secondary to-secondary/50",
  },
  {
    icon: Wallet,
    title: "Wallet Integration",
    description: "Connect with MetaMask, WalletConnect, and more. Your keys, your cars.",
    gradient: "from-accent to-accent/50",
  },
  {
    icon: FileCheck,
    title: "NFT Certificates",
    description: "Each vehicle comes with an NFT ownership certificate stored on-chain forever.",
    gradient: "from-primary to-secondary",
  },
  {
    icon: TrendingUp,
    title: "Live Auctions",
    description: "Participate in real-time blockchain auctions with transparent bidding history.",
    gradient: "from-secondary to-accent",
  },
  {
    icon: Zap,
    title: "Instant Settlement",
    description: "Fast transactions with low gas fees. Trade completed in minutes, not days.",
    gradient: "from-accent to-primary",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Why Choose <span className="text-gradient">CarChain</span>
          </h2>
          <p className="text-xl text-foreground/70">
            The most secure and innovative way to trade vehicles on the blockchain
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="glass border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.5)] transition-all`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-foreground/70">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
