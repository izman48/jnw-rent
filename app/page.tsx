import ImageCarousel from "@/components/ImageCarousel";
import BookingForm from "@/components/BookingForm";
import FeaturedVehicles from "@/components/FeaturedVehicles";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Carousel */}
      <section className="w-full">
        <ImageCarousel />
      </section>

      {/* Booking Form Section */}
      <section className="w-full bg-gray-50 py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-8">Book Your Vehicle</h2>
          <BookingForm />
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Vehicles</h2>
          <FeaturedVehicles />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
