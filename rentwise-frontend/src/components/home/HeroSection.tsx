import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import HeroFilters from "./HeroFilters";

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
              <Link href="/properties/list">
                <Button variant="outline">List Your Property</Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-[350px] w-full overflow-hidden rounded-xl bg-gradient-to-b from-primary/20 to-primary/5 sm:h-[450px]">
              <img
                src="/main/land-for-sale.png"
                alt="About Us"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                  <h3 className="text-lg font-semibold mb-4">
                    Find Your Dream Rental
                  </h3>
                 <HeroFilters/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
