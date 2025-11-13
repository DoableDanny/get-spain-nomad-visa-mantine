import Navigation from "@/components/marketing/Navigation";
import Hero from "@/components/marketing/Hero";
import Features from "@/components/marketing/Features";
import BookingSection from "@/components/marketing/BookingSection";
import SessionProvider from "@/components/providers/SessionProvider";

export default function Home() {
  return (
    <SessionProvider>
      <div className="min-h-screen">
        <Navigation />
        <Hero />
        <Features />
        <BookingSection />
        <footer className="bg-gray-900 text-white py-8">
          <div className="container mx-auto text-center">
            <p>&copy; 2024 Spain Digital Nomad Visa. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </SessionProvider>
  );
}
