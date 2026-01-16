import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Verified, TrendingUp } from "lucide-react";
import car1 from "@/assets/car1.jpg";
import car2 from "@/assets/car2.jpg";
import car3 from "@/assets/car3.jpg";

const listings = [
  {
    id: 1,
    image: car1,
    name: "Ferrari F8 Tributo",
    price: "45.2",
    year: 2023,
    mileage: "2,500 km",
    verified: true,
    trending: true,
  },
  {
    id: 2,
    image: car2,
    name: "Range Rover Sport",
    price: "28.8",
    year: 2023,
    mileage: "8,200 km",
    verified: true,
    trending: false,
  },
  {
    id: 3,
    image: car3,
    name: "Tesla Model S Plaid",
    price: "35.5",
    year: 2024,
    mileage: "1,200 km",
    verified: true,
    trending: true,
  },
];

const Marketplace = () => {
  return (
    <section id="marketplace" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Listings</span>
          </h2>
          <p className="text-xl text-foreground/70">
            Premium vehicles verified on the blockchain
          </p>
        </div>

        {/* Listings Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {listings.map((listing, index) => (
            <Card
              key={listing.id}
              className="glass border-white/10 overflow-hidden hover:border-primary/30 transition-all group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={listing.image}
                  alt={listing.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {listing.verified && (
                    <Badge className="bg-primary/90 backdrop-blur-sm border-0">
                      <Verified className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                  {listing.trending && (
                    <Badge className="bg-secondary/90 backdrop-blur-sm border-0">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                {/* Title and Price */}
                <div>
                  <h3 className="text-xl font-bold mb-2">{listing.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gradient">{listing.price}</span>
                    <span className="text-foreground/60">CCT</span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex justify-between text-sm text-foreground/60">
                  <span>{listing.year}</span>
                  <span>•</span>
                  <span>{listing.mileage}</span>
                </div>

                {/* CTA Button */}
                <Button variant="default" className="w-full">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 animate-fade-in">
          <Button variant="glass" size="lg">
            View All Listings
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Marketplace;
