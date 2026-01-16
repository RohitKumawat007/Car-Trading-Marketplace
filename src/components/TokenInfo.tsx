import { Card, CardContent } from "@/components/ui/card";
import { Coins, TrendingUp, Users, Vote, Gift, Lock } from "lucide-react";

const tokenUtilities = [
  { icon: Coins, label: "Payments", description: "Buy & sell vehicles" },
  { icon: TrendingUp, label: "Discounts", description: "Lower transaction fees" },
  { icon: Gift, label: "Rewards", description: "Earn from listings" },
  { icon: Lock, label: "Staking", description: "Passive yield generation" },
  { icon: Vote, label: "Governance", description: "Vote on platform updates" },
  { icon: Users, label: "Referrals", description: "Invite & earn bonuses" },
];

const TokenInfo = () => {
  return (
    <section id="token" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="text-gradient">CCT Token</span> Ecosystem
            </h2>
            <p className="text-xl text-foreground/70">
              Powering the future of automotive trading
            </p>
          </div>

          {/* Main Token Card */}
          <Card className="glass border-white/10 mb-12 animate-fade-in">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
                    <Coins className="w-5 h-5 text-primary" />
                    <span className="text-sm font-semibold text-primary">ERC-20 Token</span>
                  </div>
                  
                  <h3 className="text-3xl font-bold">CarChain Token (CCT)</h3>
                  
                  <p className="text-foreground/70 text-lg">
                    The native utility token that powers all transactions, rewards, and governance on the CarChain platform.
                  </p>

                  <div className="space-y-3 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60">Total Supply</span>
                      <span className="font-bold text-gradient">1,000,000,000 CCT</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60">Transaction Burn</span>
                      <span className="font-bold text-gradient">1% per trade</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60">Network</span>
                      <span className="font-bold">Ethereum / Polygon</span>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
                  <div className="relative glass p-8 rounded-3xl border border-white/10 text-center space-y-4">
                    <div className="text-6xl font-bold text-gradient">CCT</div>
                    <div className="text-foreground/60">CarChain Token</div>
                    <div className="pt-4 space-y-2">
                      <div className="text-sm text-foreground/50">Current Price</div>
                      <div className="text-3xl font-bold">$0.12</div>
                      <div className="text-sm text-secondary">+24.5% (24h)</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Token Utilities Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {tokenUtilities.map((utility, index) => {
              const Icon = utility.icon;
              return (
                <Card
                  key={index}
                  className="glass border-white/10 hover:border-primary/30 transition-all group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 text-center space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)] transition-all">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-bold">{utility.label}</h4>
                    <p className="text-sm text-foreground/60">{utility.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenInfo;
