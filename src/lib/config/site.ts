/**
 * Centralized Site Configuration for ROCK ONE SQUARE
 * 
 * Single source of truth for official project information, contact details,
 * maps location, and core vertical specifications.
 */

export const SITE_CONFIG = {
  name: 'ROCK ONE SQUARE',
  shortName: 'Rock One Square',
  tagline: 'DESIGNED TO ELEVATE EVERY EXPERIENCE.',
  subTagline: 'One Landmark Address. A World of Possibilities.',
  developerName: 'Senflore Hospitality LLP',

  // Official Project Milestone
  milestone: 'POSSESSION SOON',
  completedFloors: 0,
  totalFloors: 10,

  // Four Main Verticals
  verticals: [
    'Retail',
    'Entertainment',
    'Modern Offices',
    'Studio Apartments',
  ] as const,

  // Official Contact Details
  contact: {
    number: '9999092951',
    displayNumber: '+91 9999092951',
    internationalNumber: '+919999092951',
    telHref: 'tel:+919999092951',
    whatsappNumber: '919999092951',
    whatsappHref: 'https://wa.me/919999092951',
    email: 'sales@rockonesquare.com',
    hours: 'Monday to Sunday, 10 AM–9 PM',
  },

  // Official Location & Directions
  location: {
    address: 'Raj Nagar Extension',
    city: 'Ghaziabad',
    state: 'Uttar Pradesh',
    country: 'India',
    pincode: '201003',
    roadFrontage: '250 Feet Road Frontage',
    landParcel: '~2 Lakh Sq. Ft.',
    mapsUrl: 'https://www.google.com/maps?rlz=1C1ONGR_enIN1038IN1038&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIGCAEQRRg8MgYIAhBFGDwyBggDEEUYPNIBBzY1NGowajeoAgCwAgA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KadyCv2Y8Qw5Me5eRwohxbRO&daddr=Rock+One+Sqaure,+1001,+Ghaziabad,+Uttar+Pradesh+201003',
    coordinates: {
      latitude: 28.6765,
      longitude: 77.4369,
    },
  },

  // Official RERA Information
  rera: {
    registrationNumber: 'UPRERAPRJ352708/09/2026',
    reratrackerUrl: 'https://reratracker.com',
    certificateUrl: 'https://drive.google.com/file/d/1SAh9McV2Y7wxjs76IfmDSiv7-1oiNHBr/view?usp=sharing',
    upReraUrl: 'https://up-rera.in',
  },

  // Official Branding Assets
  brand: {
    logo: '/images/logo.png',
    logoWidth: 1024,
    logoHeight: 342,
  },
} as const

export type SiteConfig = typeof SITE_CONFIG
