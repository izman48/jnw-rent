import Image from 'next/image';

// Mock data - In production, this would come from the database
const featuredVehicles = [
  {
    id: '1',
    name: 'Toyota Prado',
    brand: 'Toyota',
    category: 'SUV',
    pricePerDay: 12000,
    seats: 7,
    transmission: 'Automatic',
    fuelType: 'Diesel',
    imagePath: '/images/vehicles/placeholder-suv.jpg',
    description: 'Perfect for family trips and long journeys'
  },
  {
    id: '2',
    name: 'Toyota Axio',
    brand: 'Toyota',
    category: 'Sedan',
    pricePerDay: 6000,
    seats: 5,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    imagePath: '/images/vehicles/placeholder-sedan.jpg',
    description: 'Economical and comfortable for city driving'
  },
  {
    id: '3',
    name: 'Toyota KDH Van',
    brand: 'Toyota',
    category: 'Van',
    pricePerDay: 15000,
    seats: 14,
    transmission: 'Manual',
    fuelType: 'Diesel',
    imagePath: '/images/vehicles/placeholder-van.jpg',
    description: 'Ideal for group travel and tours'
  }
];

export default function FeaturedVehicles() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featuredVehicles.map((vehicle) => (
        <div
          key={vehicle.id}
          className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
        >
          {/* Vehicle Image */}
          <div className="relative h-48 bg-gray-200">
            <Image
              src={vehicle.imagePath}
              alt={vehicle.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Vehicle Details */}
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold text-gray-900">{vehicle.name}</h3>
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                {vehicle.category}
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-4">{vehicle.description}</p>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
              <div className="flex items-center text-gray-700">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {vehicle.seats} Seats
              </div>

              <div className="flex items-center text-gray-700">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {vehicle.fuelType}
              </div>

              <div className="flex items-center text-gray-700">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                {vehicle.transmission}
              </div>

              <div className="flex items-center text-gray-700">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Available
              </div>
            </div>

            {/* Price and CTA */}
            <div className="border-t pt-4 flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold text-blue-600">
                  LKR {vehicle.pricePerDay.toLocaleString()}
                </span>
                <span className="text-gray-600 text-sm"> /day</span>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium">
                Book Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
