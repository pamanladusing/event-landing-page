import { EventDetails } from "@/components/event-details";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-purple-500/30">
      <Navbar />
      <Hero />
      <EventDetails />

      {/* Footer Area */}
      <footer className="py-12 border-t border-white/10 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Event Organizer. All rights reserved.</p>
      </footer>
    </main>
  );
}
