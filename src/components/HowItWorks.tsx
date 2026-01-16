import { Wallet, Upload, Shield, Key } from "lucide-react";

const steps = [
  {
    icon: Wallet,
    title: "Connect Wallet",
    description: "Link your crypto wallet (MetaMask, WalletConnect) to get started securely.",
    step: "01",
  },
  {
    icon: Upload,
    title: "List or Browse",
    description: "Upload your car with details and photos, or browse verified listings from sellers.",
    step: "02",
  },
  {
    icon: Shield,
    title: "Secure Escrow",
    description: "Funds are locked in smart contract escrow until both parties confirm the transaction.",
    step: "03",
  },
  {
    icon: Key,
    title: "Ownership Transfer",
    description: "Receive your NFT certificate of ownership and complete the on-chain transfer.",
    step: "04",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            How <span className="text-gradient">CarChain</span> Works
          </h2>
          <p className="text-xl text-foreground/70">
            Trade vehicles securely in four simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative group animate-fade-in"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Step number */}
                  <div className="absolute -top-4 -left-4 text-8xl font-bold text-primary/10 group-hover:text-primary/20 transition-all">
                    {step.step}
                  </div>

                  {/* Content card */}
                  <div className="relative glass p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-all h-full">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.5)] transition-all">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold">{step.title}</h3>
                        <p className="text-foreground/70">{step.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Connector line (hidden on mobile and last item) */}
                  {index < steps.length - 1 && index % 2 === 0 && (
                    <div className="hidden md:block absolute top-1/2 right-0 w-12 h-0.5 bg-gradient-to-r from-primary/50 to-transparent translate-x-full" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
