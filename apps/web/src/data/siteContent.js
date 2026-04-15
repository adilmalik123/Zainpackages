import {
  BadgeCheck,
  Box,
  Briefcase,
  Brush,
  ClipboardList,
  Factory,
  FileText,
  Gift,
  Handshake,
  Layers3,
  Package,
  Smile,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';

export const company = {
  name: 'Zain Packages',
  phone: '+92 305 960 8328',
  email: 'info@zainpackages.com',
  whatsapp: '923059608328',
  whatsappDisplay: '+92 305 960 8328',
  socials: {
    facebook: '#',
    instagram: '#',
    tiktok: '#',
    youtube: '#',
  },
  address: 'Shadman, Lahore, Pakistan',
  hours: 'Mon-Sat, 9:00 AM to 6:00 PM',
};

export const primaryProcess = [
  {
    step: '01',
    title: 'Order Placement',
    description:
      'Customers place an order for custom tissue boxes and share quantity, size, tissue requirements, branding goals, and delivery needs.',
    icon: ClipboardList,
    color: 'from-[#1E90FF] to-[#00CFE8]',
  },
  {
    step: '02',
    title: 'Custom Design',
    description:
      'A unique tissue box design is created according to the client brand identity, layout requirements, and packaging style.',
    icon: Brush,
    color: 'from-[#FF4DA6] to-[#7C3AED]',
  },
  {
    step: '03',
    title: 'Client Approval',
    description:
      'The design is shared with the client for approval before production so every detail is confirmed before printing begins.',
    icon: Handshake,
    color: 'from-[#FFC107] to-[#FF6F00]',
  },
  {
    step: '04',
    title: 'Professional Printing',
    description:
      'The approved artwork is printed using high-quality printing methods that produce vibrant colors and consistent brand presentation.',
    icon: FileText,
    color: 'from-[#0B3C5D] to-[#1E90FF]',
  },
  {
    step: '05',
    title: 'Box Manufacturing',
    description:
      'Printed sheets are converted into durable tissue boxes with accurate cutting, folding, structure control, and clean finishing.',
    icon: Factory,
    color: 'from-[#333333] to-[#00CFE8]',
  },
  {
    step: '06',
    title: 'Tissue Filling',
    description:
      'High-quality tissues are stacked and placed inside each box so the product is practical, neat, and ready for use.',
    icon: Sparkles,
    color: 'from-[#28C76F] to-[#00CFE8]',
  },
  {
    step: '07',
    title: 'Packaging and Delivery',
    description:
      'Finished tissue boxes are securely packed and delivered to the client ready for restaurants, offices, hospitals, hotels, and retail locations.',
    icon: Truck,
    color: 'from-[#FF6F00] to-[#1E90FF]',
  },
  {
    step: '08',
    title: 'Satisfied Client',
    description:
      'The client receives ready-to-use custom tissue boxes that support brand image, daily operations, and a professional customer experience.',
    icon: Smile,
    color: 'from-[#FF4DA6] to-[#28C76F]',
  },
];

export const secondaryServices = [
  { title: 'Brochure Printing', icon: FileText },
  { title: 'Restaurant Menu Printing', icon: UtensilsCrossed },
  { title: 'Corporate Identity Materials', icon: Briefcase },
  { title: 'Business Cards and Stationery', icon: BadgeCheck },
  { title: 'Pizza Boxes', icon: Box },
  { title: 'Food Packaging Boxes', icon: Package },
  { title: 'Custom Product Packaging Boxes', icon: Layers3 },
  { title: 'Printed Handbags and Paper Bags', icon: ShoppingBag },
  { title: 'Retail Packaging', icon: Store },
  { title: 'Marketing Materials', icon: Gift },
];

export const designServices = [
  'Logo design',
  'Packaging design',
  'Tissue box design',
  'Corporate identity design',
  'Print-ready artwork',
  'Branding design',
];

export const featuredProducts = [
  {
    title: 'Corporate Tissue Boxes',
    description: 'Branded boxes for offices, clinics, and executive spaces.',
    accent: 'bg-[#1E90FF]',
  },
  {
    title: 'Restaurant Tabletop Boxes',
    description: 'Colorful, presentation-focused boxes designed for tables, counters, and dining service.',
    accent: 'bg-[#FF6F00]',
  },
  {
    title: 'Hospital and Clinic Boxes',
    description: 'Clean, durable, high-volume boxes with strong brand visibility and practical handling.',
    accent: 'bg-[#28C76F]',
  },
  {
    title: 'Retail Counter Boxes',
    description: 'Premium presentation packaging for stores, salons, showrooms, and waiting areas.',
    accent: 'bg-[#FF4DA6]',
  },
];

export const industries = [
  'Restaurants and cafes',
  'Hotels and guest houses',
  'Hospitals and clinics',
  'Corporate offices',
  'Retail stores',
  'Pharmacies and wellness brands',
];

export const packagingSolutions = [
  {
    title: 'Pizza Boxes',
    description: 'Strong board structures with sharp branding and reliable takeaway performance.',
  },
  {
    title: 'Food Packaging Boxes',
    description: 'Durable packaging for bakeries, snacks, fast food, desserts, and meal delivery brands.',
  },
  {
    title: 'Custom Product Packaging Boxes',
    description: 'Tailored packaging structures for cosmetics, apparel, gifts, electronics, and promotional products.',
  },
  {
    title: 'Retail Packaging',
    description: 'Shelf-ready packaging built to improve product visibility and customer perception.',
  },
];

export const proofPoints = [
  'Complete in-house journey from design to delivery',
  'Bright, accurate printing with strong finishing quality',
  'Flexible production for recurring and campaign-based orders',
  'Brand-focused packaging for professional business presentation',
];

export const pageIntroStats = [
  { value: '8-Step', label: 'production workflow' },
  { value: '10+', label: 'print and packaging services' },
  { value: '6', label: 'creative design specialties' },
  { value: '100', label: 'minimum order units' },
  { value: 'Fast', label: 'delivery support' },
];

export const colorBands = ['#1E90FF', '#28C76F', '#FFC107', '#FF4DA6'];

export const siteImages = {
  hero: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80',
  tissueProduction: '/images/section-images/tissue-box-production.jpg',
  printing: '/images/section-images/professional-printing-setup.jpg',
  packaging: '/images/section-images/custom-packaging-retail-boxes.jpg',
  graphicDesign: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
  heroSlides: [
    { src: '/images/slider/dogar-sajji-custom-tissue-box-popup-size.jpg' },
    { src: '/images/slider/pak-punjab-tikka-house-lahore-standard-150ply-size.jpg' },
    { src: '/images/slider/Deedaz-Beauty-solutions-tissue-box.jpg', href: 'https://www.deedaz.com/' },
    { src: '/images/slider/vital-petroleum-tissue-box-50ply-medium.jpg', href: '/custom-packaging' },
    { src: '/images/slider/budget-baby-diapers-tissue-box-small-size.jpg', href: '/order' },
    { src: '/images/slider/hpc-hafiz-plastic-gujranwala-tissue-box.jpg' },
    { src: '/images/slider/qasr-e-mehboob-banquet-hall-tissue-box.jpg', href: '/printing-services' },
    { src: '/images/slider/dogar-sajji-custom-tissue-box-special-size-thokar-multan-road-lahore.jpg', href: '/graphic-design' },
  ],
  productCards: [
    '/images/featured-products/corporate-tissue-boxes.jpg',
    '/images/featured-products/restaurant-tabletop-boxes.jpg',
    '/images/featured-products/hospital-clinic-boxes.jpg',
    '/images/featured-products/retail-counter-boxes.jpg',
  ],
};
