import { CheckCircle, Home, Search } from "lucide-react";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full py-12 md:py-24 lg:py-32 font-poppins"
    >
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-text-theme">
              How It Works
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              Our platform makes renting properties simple and transparent for
              both landlords and tenants.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="flex h-12 w-12 bg-theme text-white items-center justify-center rounded-full ">
              <Search className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-theme">
                Search Properties
              </h3>D
              <p className="text-muted-foreground">
                Browse through our extensive listings with detailed filters to
                find your perfect match.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="flex h-12 w-12 bg-theme text-white items-center justify-center rounded-full ">
              <Home className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-theme">Book Visits</h3>
              <p className="text-muted-foreground">
                Schedule property viewings online and communicate directly with
                landlords.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-4">
            <div className="flex h-12 w-12 bg-theme text-white items-center justify-center rounded-full ">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-theme">
                Secure Agreements
              </h3>
              <p className="text-muted-foreground">
                Complete rental agreements and manage payments securely through
                our platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
