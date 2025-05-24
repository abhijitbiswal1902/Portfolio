import ContactFormClient from "./contact-form-client";

export default function ContactFormSection() {
  return (
    <section id="contact" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 border border-primary/20 shadow-[0px_-3px_20px_0px_hsl(var(--accent)/0.7),_0px_0px_30px_0px_hsl(var(--primary)/0.4),_5px_5px_20px_-5px_hsl(35_100%_55%/0.6)] rounded-xl">
        <ContactFormClient />
      </div>
    </section>
  );
}
