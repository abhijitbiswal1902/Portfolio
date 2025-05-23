import AiAssistantClient from "./ai-assistant-client";

export default function AiAssistantSection() {
  return (
    <section id="ai-assistant" className="w-full py-16 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <AiAssistantClient />
      </div>
    </section>
  );
}
