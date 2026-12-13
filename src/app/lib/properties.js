
export const properties = [
  {
    id: "KF-001",
    name: "Logistics Distribution Centre",
    city: "Berlin",
    country: "Germany",
     latitude: 52.5200,
  longitude: 13.4050,
    region: "Europe",
    assetClass: "Industrial & Logistics",
    size: 450000,
    income: 8500000,
    yield: 6.8,
    price: 125000000,
    tenure: "Freehold",
    status: "Available",
    description:
      "A modern logistics distribution centre located in a strategic European transport corridor.",
    highlights: [
      "Strategic logistics location",
      "Long-term tenant income",
      "Modern distribution facilities",
    ],
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200",
  },
  {
    id: "KF-002",
    name: "Premium Office Tower",
    city: "London",
    country: "United Kingdom",
     latitude: 52.5200,
  longitude: 13.4050,
    region: "UK",
    assetClass: "Offices",
    size: 280000,
    income: 12000000,
    yield: 5.9,
    price: 205000000,
    tenure: "Leasehold",
    status: "Available",
    description:
      "A premium commercial office investment in a leading London business district.",
    highlights: [
      "Prime business district",
      "Institutional-grade office space",
      "Established commercial location",
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200",
  },
  {
    id: "KF-003",
    name: "Luxury Hospitality Portfolio",
    city: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
     latitude: 25.2769,
  longitude: 55.2962,
    assetClass: "Hotels",
    size: 180000,
    income: 15500000,
    yield: 7.2,
    price: 215000000,
    tenure: "Freehold",
    status: "Available",
    description:
      "A hospitality investment opportunity in one of the Middle East's leading tourism destinations.",
    highlights: [
      "Established tourism market",
      "Premium hospitality positioning",
      "Strong investment potential",
    ],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
  },
  {
    id: "KF-004",
    name: "Retail Shopping Centre",
    city: "Sydney",
    country: "Australia",
    region: "Australia",
     latitude: -33.8688,
  longitude: 151.2093,
    assetClass: "Retail",
    size: 320000,
    income: 9800000,
    yield: 6.1,
    price: 160000000,
    tenure: "Freehold",
    status: "Available",
    description:
      "A retail-led investment opportunity serving an established metropolitan catchment.",
    highlights: [
      "Established retail location",
      "Diverse tenant mix",
      "Long-term investment opportunity",
    ],
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
  },
  {
    id: "KF-005",
    name: "Mixed-Use Commercial Estate",
    city: "Singapore",
    country: "Singapore",
    region: "Asia",
     latitude: 1.3521,
  longitude: 103.8199,
    assetClass: "Mixed Use",
    size: 210000,
    income: 11200000,
    yield: 6.5,
    price: 172000000,
    tenure: "Leasehold",
    status: "Available",
    description:
      "A mixed-use commercial asset combining multiple income-generating components.",
    highlights: [
      "Diversified income sources",
      "Urban commercial location",
      "Multiple asset uses",
    ],
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200",
  },
  {
    id: "KF-006",
    name: "Industrial Manufacturing Facility",
    city: "Chicago",
    country: "United States",
    region: "USA",
     latitude: 41.8781,
  longitude: -87.6298,
    assetClass: "Industrial & Logistics",
    size: 390000,
    income: 7200000,
    yield: 7.0,
    price: 103000000,
    tenure: "Freehold",
    status: "Available",
    description:
      "A substantial industrial asset positioned within an established manufacturing market.",
    highlights: [
      "Established industrial location",
      "Large operational footprint",
      "Income-producing opportunity",
    ],
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1200",
  },
];

export const regions = [
  "Asia",
  "Australia",
  "Europe",
  "UK",
  "USA",
  "Africa",
  "Middle East",
  "Rest of the World",
];

export const assetClasses = [
  "All Assets",
  "Industrial & Logistics",
  "Retail",
  "Offices",
  "Hotels",
  "Mixed Use",
  "Other / Miscellaneous",
];

export function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatSize(value) {
  return new Intl.NumberFormat("en-US").format(value) + " sq ft";
}
