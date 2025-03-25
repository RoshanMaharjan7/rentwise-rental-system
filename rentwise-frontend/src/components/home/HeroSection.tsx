import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-28 bg-secondary font-poppins ">
      <div className="container px-4 md:px-8 max-w-[1400px] mx-auto">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-2">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-5">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none text-text-theme">
                Find Your Perfect Rental Property
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-lg">
                Connect with landlords, explore properties, and manage your
                rentals all in one place.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/properties">
                <Button className="gap-1.5">
                  Browse Properties
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline">List Your Property</Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-[350px] w-full overflow-hidden rounded-xl bg-gradient-to-b from-primary/20 to-primary/5 sm:h-[450px]">
              <img
                src="/home/land-for-sale.png"
                alt="About Us"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                  <h3 className="text-lg font-semibold mb-4">
                    Find Your Dream Rental
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Location</label>
                        <input
                          type="text"
                          placeholder="City, neighborhood..."
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Property Type
                        </label>
                        <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                          <option>Any</option>
                          <option>Apartment</option>
                          <option>House</option>
                          <option>Commercial</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Min Price</label>
                        <input
                          type="number"
                          placeholder="$0"
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Max Price</label>
                        <input
                          type="number"
                          placeholder="$5000"
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <Button className="w-full gap-1.5">
                      <Search className="h-4 w-4" />
                      Search Properties
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
