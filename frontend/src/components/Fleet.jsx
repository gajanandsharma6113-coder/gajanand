import React from 'react';
import { Users, Gauge, CheckCircle } from 'lucide-react';
import { fleet } from '../data/mockData';

export const Fleet = () => {
  return (
    <section id="fleet" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Our Fleet</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Choose Your Ride
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Well-maintained vehicles with professional drivers for a comfortable journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {fleet.map((car) => (
            <div 
              key={car.id}
              className="group bg-gradient-to-b from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border border-gray-200"
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img 
                  src={car.image} 
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {car.type}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {car.name}
                </h3>

                <div className="flex items-center gap-4 mb-4 text-gray-600">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">{car.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge className="w-4 h-4" />
                    <span className="text-sm">₹{car.pricePerKm}/km</span>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  {car.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing Info */}
                <div className="bg-orange-50 rounded-lg p-3 mb-4 text-sm">
                  <p className="text-gray-700 font-semibold mb-1">One-Way Pricing:</p>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Old Route:</span>
                    <span className="font-bold text-orange-600">₹{car.oldRoutePrice}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Expressway:</span>
                    <span className="font-bold text-orange-600">₹{car.newRoutePrice}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
