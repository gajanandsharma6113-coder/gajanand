// Mock data for Garima Travels

export const businessInfo = {
  name: "Garima Travels",
  phone: "9351787878",
  email: "gajanandsharma6113@gmail.com",
  address: "Jaipur, Rajasthan, India"
};

export const services = [
  {
    id: 1,
    title: "Jaipur to Delhi",
    description: "Comfortable one-way taxi service from Jaipur to Delhi with experienced drivers",
    icon: "navigation",
    basePrice: 3500
  },
  {
    id: 2,
    title: "Delhi to Jaipur",
    description: "Reliable one-way taxi service from Delhi to Jaipur with professional chauffeurs",
    icon: "navigation-2",
    basePrice: 3500
  },
  {
    id: 3,
    title: "Rajasthan Tours",
    description: "Explore the beautiful heritage and culture of Rajasthan with our guided tours",
    icon: "map",
    basePrice: 5000
  }
];

export const fleet = [
  {
    id: 1,
    name: "Toyota Innova Crysta",
    type: "Premium MPV",
    capacity: "7 Seater",
    features: ["AC", "Music System", "Spacious", "Premium Comfort"],
    pricePerKm: 16,
    tourPricePerKm: 16,
    oldRoutePrice: 5000,
    newRoutePrice: 5500,
    image: "https://images.unsplash.com/photo-1748215210950-536c6621629a"
  },
  {
    id: 2,
    name: "Toyota Hycross",
    type: "Luxury SUV",
    capacity: "7 Seater",
    features: ["AC", "Hybrid", "Premium Interior", "Advanced Safety"],
    pricePerKm: 17,
    tourPricePerKm: 17,
    oldRoutePrice: 5500,
    newRoutePrice: 6000,
    image: "https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d"
  },
  {
    id: 3,
    name: "Maruti Ertiga",
    type: "Comfortable MPV",
    capacity: "7 Seater",
    features: ["AC", "Music System", "Fuel Efficient", "Spacious"],
    pricePerKm: 12,
    tourPricePerKm: 13,
    oldRoutePrice: 3900,
    newRoutePrice: 4400,
    image: "https://images.pexels.com/photos/15509461/pexels-photo-15509461.jpeg"
  },
  {
    id: 4,
    name: "Maruti Dzire",
    type: "Compact Sedan",
    capacity: "4 Seater",
    features: ["AC", "Music System", "Fuel Efficient", "Comfortable"],
    pricePerKm: 10,
    tourPricePerKm: 10,
    oldRoutePrice: 3000,
    newRoutePrice: 3500,
    image: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a"
  }
];

export const tourPackages = [
  {
    id: 1,
    name: "Jaipur City Tour",
    duration: "Full Day",
    places: ["Hawa Mahal", "Amber Fort", "City Palace", "Jantar Mantar", "Jal Mahal"],
    price: 2500,
    image: "https://images.unsplash.com/photo-1706961121783-4ae6c933983a",
    description: "Explore the Pink City's magnificent forts and palaces"
  },
  {
    id: 2,
    name: "Khatu Shyam Darshan",
    duration: "Full Day",
    places: ["Khatu Shyam Temple", "Ringas", "Sikar"],
    price: 4000,
    image: "https://images.pexels.com/photos/36418716/pexels-photo-36418716.jpeg",
    description: "Spiritual journey to the sacred Khatu Shyam temple"
  },
  {
    id: 3,
    name: "Salasar Balaji Tour",
    duration: "Full Day",
    places: ["Salasar Balaji Temple", "Sujangarh"],
    price: 4500,
    image: "https://images.pexels.com/photos/570031/pexels-photo-570031.jpeg",
    description: "Divine visit to the famous Salasar Balaji temple"
  },
  {
    id: 4,
    name: "Udaipur Tour",
    duration: "2-3 Days",
    places: ["City Palace", "Lake Pichola", "Jag Mandir", "Fateh Sagar Lake", "Sajjangarh"],
    price: null,
    priceText: "Tours available at minimum price",
    image: "https://images.unsplash.com/photo-1706961121527-4017856774c7",
    description: "Experience the romance of the City of Lakes"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "Delhi",
    rating: 5,
    comment: "Excellent service! Very punctual and comfortable journey from Delhi to Jaipur.",
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Jaipur",
    rating: 5,
    comment: "Best taxi service in Jaipur. The driver was very professional and the car was clean.",
    date: "2024-01-10"
  },
  {
    id: 3,
    name: "Amit Patel",
    location: "Mumbai",
    rating: 5,
    comment: "Wonderful Udaipur tour package. Everything was well organized and hassle-free.",
    date: "2024-01-05"
  }
];

export const routes = [
  {
    from: "Jaipur",
    to: "Delhi",
    distance: "280 km",
    duration: "5-6 hours",
    oldRoute: {
      name: "Old Route (NH 48)",
      distance: "280 km",
      pricing: [
        { vehicle: "Dzire", price: 3000 },
        { vehicle: "Ertiga", price: 3900 },
        { vehicle: "Innova Crysta", price: 5000 }
      ]
    },
    newRoute: {
      name: "New Route (Delhi-Mumbai Expressway)",
      distance: "250 km",
      duration: "4-5 hours",
      pricing: [
        { vehicle: "Dzire", price: 3500 },
        { vehicle: "Ertiga", price: 4400 },
        { vehicle: "Innova Crysta", price: 5500 }
      ]
    }
  },
  {
    from: "Delhi",
    to: "Jaipur",
    distance: "280 km",
    duration: "5-6 hours",
    oldRoute: {
      name: "Old Route (NH 48)",
      distance: "280 km",
      pricing: [
        { vehicle: "Dzire", price: 3000 },
        { vehicle: "Ertiga", price: 3900 },
        { vehicle: "Innova Crysta", price: 5000 }
      ]
    },
    newRoute: {
      name: "New Route (Delhi-Mumbai Expressway)",
      distance: "250 km",
      duration: "4-5 hours",
      pricing: [
        { vehicle: "Dzire", price: 3500 },
        { vehicle: "Ertiga", price: 4400 },
        { vehicle: "Innova Crysta", price: 5500 }
      ]
    }
  }
];
