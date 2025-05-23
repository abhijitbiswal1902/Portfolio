import ContactFormClient from "./contact-form-client";

export default function ContactFormSection() {
  return (
    <section id="contact" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-16 border border-primary/30 shadow-[0_0_15px_3px_hsl(var(--primary)/0.4),_0_0_5px_1px_hsl(var(--accent)/0.4)] rounded-xl">
        <ContactFormClient />
      </div>
    </section>
  );
}
