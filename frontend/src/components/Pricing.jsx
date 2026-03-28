import React from 'react';
import { Car, Route, Zap } from 'lucide-react';
import { routes } from '../data/mockData';

export const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Transparent Pricing</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            One-Way Taxi Rates
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Choose from two routes - Old NH 48 or the faster Delhi-Mumbai Expressway
          </p>
        </div>

        {/* Jaipur to Delhi & Delhi to Jaipur */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {routes.map((route, idx) => (
            <div key={idx} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Route className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {route.from} → {route.to}
                  </h3>
                  <p className="text-sm text-gray-600">{route.distance}</p>
                </div>
              </div>

              {/* Old Route */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Car className="w-5 h-5 text-gray-700" />
                  <h4 className="font-bold text-gray-900">{route.oldRoute.name}</h4>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="space-y-2">
                    {route.oldRoute.pricing.map((item, i) => (
                      <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                        <span className="text-gray-700 font-medium">{item.vehicle}</span>
                        <span className="text-xl font-bold text-orange-600">₹{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* New Route */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-5 h-5 text-orange-600" />
                  <h4 className="font-bold text-gray-900">{route.newRoute.name}</h4>
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-semibold">
                    Faster
                  </span>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-4 border-2 border-orange-200">
                  <p className="text-sm text-gray-600 mb-3">
                    {route.newRoute.distance} • {route.newRoute.duration}
                  </p>
                  <div className="space-y-2">
                    {route.newRoute.pricing.map((item, i) => (
                      <div key={i} className="flex justify-between items-center py-2 border-b border-orange-100 last:border-0">
                        <span className="text-gray-700 font-medium">{item.vehicle}</span>
                        <span className="text-xl font-bold text-orange-600">₹{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tour Pricing Info */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-8 text-white">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Rajasthan Tour Packages</h3>
              <p className="text-orange-100">Flexible pricing based on distance traveled</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                <p className="text-sm text-orange-100 mb-2">Maruti Dzire</p>
                <p className="text-3xl font-bold">₹10</p>
                <p className="text-sm text-orange-100">per km</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                <p className="text-sm text-orange-100 mb-2">Maruti Ertiga</p>
                <p className="text-3xl font-bold">₹13</p>
                <p className="text-sm text-orange-100">per km</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                <p className="text-sm text-orange-100 mb-2">Toyota Innova</p>
                <p className="text-3xl font-bold">₹16</p>
                <p className="text-sm text-orange-100">per km</p>
              </div>
            </div>
            <p className="text-center text-sm text-orange-100 mt-6">
              * Prices inclusive of driver allowance. Toll, parking & state taxes extra.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
