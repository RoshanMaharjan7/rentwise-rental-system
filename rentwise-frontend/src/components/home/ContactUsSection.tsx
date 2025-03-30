import ContactUsForm from "./ContactUsForm";

export const ContactUsSection = () => {
  return (
    <section
      id="contact"
      className="w-full py-12 md:py-24 lg:py-32 bg-secondary font-poppins"
    >
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-text-theme">
              Get In Touch
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              Have questions or need assistance? We&apos;re here to help.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-text-theme">
                Contact Information
              </h3>
              <p className="text-muted-foreground">
                Our team is available Monday through Friday, 9am to 5pm.
              </p>
            </div>
            <div className="space-y-2">
              <p className="flex items-center gap-2">
                <span className="font-medium">Email:</span> contact@rentwise.com
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium">Phone:</span> +977 9818000000
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium">Address:</span> Kathmandu, Nepal
              </p>
            </div>
          </div>
          <ContactUsForm />
        </div>
      </div>
    </section>
  );
};

export default ContactUsSection;
