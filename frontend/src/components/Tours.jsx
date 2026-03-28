import React from 'react';
import { MapPin, Clock, IndianRupee, ArrowRight } from 'lucide-react';
import { tourPackages } from '../data/mockData';

export const Tours = () => {
  return (
    <section id="tours" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Tour Packages</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Explore Rajasthan
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover the rich heritage and culture of Rajasthan with our curated tour packages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {tourPackages.map((tour) => (
            <div 
              key={tour.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={tour.image} 
                  alt={tour.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {tour.name}
                  </h3>
                  <div className="flex items-center gap-2 text-white/90 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{tour.duration}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {tour.description}
                </p>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-500" />
                    Places Covered:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tour.places.slice(0, 3).map((place, index) => (
                      <span 
                        key={index}
                        className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full"
                      >
                        {place}
                      </span>
                    ))}
                    {tour.places.length > 3 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        +{tour.places.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  {tour.price ? (
                    <>
                      <div className="flex items-center gap-1">
                        <IndianRupee className="w-5 h-5 text-orange-600" />
                        <span className="text-2xl font-bold text-gray-900">{tour.price}</span>
                      </div>
                      <button className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all">
                        Book
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="w-full">
                      <p className="text-sm text-gray-600 font-medium mb-2">{tour.priceText}</p>
                      <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all">
                        Get Quote
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
