import { Property, Feature, NavItem } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 1,
    title: "The Pinnacle Penthouse",
    location: "Manhattan, New York",
    price: "$45,000,000",
    beds: 5,
    baths: 6.5,
    sqft: "8,500",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
    description: "A triplex penthouse redefining the skyline with 360-degree views."
  },
  {
    id: 2,
    title: "Azure Coast Villa",
    location: "Malibu, California",
    price: "$28,500,000",
    beds: 6,
    baths: 8,
    sqft: "12,000",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
    description: "Modernist masterpiece perched above the Pacific with private beach access."
  },
  {
    id: 3,
    title: "Aspen Alpine Estate",
    location: "Aspen, Colorado",
    price: "$19,750,000",
    beds: 7,
    baths: 9,
    sqft: "15,000",
    image: "https://images.unsplash.com/photo-1513584685908-95c9e1394c58?q=80&w=2072&auto=format&fit=crop",
    description: "Ski-in/ski-out luxury chalet blending rustic charm with contemporary elegance."
  }
];

export const FEATURES: Feature[] = [
  {
    id: 1,
    title: "Private Concierge",
    description: "24/7 personalized service to manage your lifestyle needs.",
    iconName: "UserCheck"
  },
  {
    id: 2,
    title: "Smart Architecture",
    description: "Homes integrated with cutting-edge automation and sustainable tech.",
    iconName: "Home"
  },
  {
    id: 3,
    title: "Exclusive Security",
    description: "State-of-the-art biometric security systems for total peace of mind.",
    iconName: "Shield"
  },
  {
    id: 4,
    title: "Global Portfolio",
    description: "Access to off-market properties in the world's most coveted locations.",
    iconName: "Globe"
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Collection", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#features" },
  { label: "Contact", href: "#contact" },
];