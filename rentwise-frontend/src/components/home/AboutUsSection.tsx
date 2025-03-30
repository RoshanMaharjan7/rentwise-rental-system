import { Shield } from "lucide-react";

export function AboutUsSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 font-poppins">
      <div className="container px-4 md:px-6 max-w-[1400px] mx-auto">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-text-theme">
                About RentWise
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
                We&apos;re on a mission to make property rentals simple,
                transparent, and hassle-free for everyone.
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-sm">
                RentWise was founded with a simple goal: to transform the rental
                experience. We understand the challenges faced by both landlords
                and tenants in the traditional rental market.
              </p>
              <p className="text-sm">
                Our platform bridges the gap by providing a comprehensive
                digital solution that connects property owners with potential
                tenants, streamlines the rental process, and ensures
                transparency at every step.
              </p>
              <p className="text-sm">
                Whether you&apos;re looking for your next home or wanting to
                list your property, RentWise provides the tools and support you
                need for a successful rental experience.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-[400px] w-full overflow-hidden rounded-xl bg-muted">
              <img
                src="/main/rent.png"
                alt="About Us"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
