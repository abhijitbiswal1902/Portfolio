import ContactFormClient from "./contact-form-client";

export default function ContactFormSection() {
  return (
    <section id="contact" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <ContactFormClient />
      </div>
    </section>
  );
}
