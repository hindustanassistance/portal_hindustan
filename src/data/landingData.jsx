import React from 'react';
import {
  Shield, Clock, Users, Star, Truck, Zap, Wrench, Car,
  CheckCircle2 as CircleCheckBig, Phone, Award, MapPin,
  MapPin as MapPin$1, Battery, Smartphone, Droplets, MessageSquare,
  Building, Fuel, CreditCard, Briefcase, Map as Map$2, Heart,
  Truck as TruckElectric
} from 'lucide-react';

export const planData = {
  "4-wheeler-car": {
    "freedom-towing": {
      planDetails: [{
        icon: Shield,
        label: "Coverage Radius",
        value: "Pan India"
      }, {
        icon: MapPin$1,
        label: "Nearest Authorised Dealer Towing(annually)",
        value: "Unlimited"
      }, {
        icon: MapPin$1,
        label: "Choice Dealer Towing(annually)",
        value: "1 time"
      }, {
        icon: Battery,
        label: "Battery Jump Start",
        value: "On Actuals"
      }, {
        icon: Wrench,
        label: "Flat tyre assistance",
        value: "On Actuals"
      }, {
        icon: Shield,
        label: "Locked/lost key",
        value: "On Actuals"
      }, {
        icon: Truck,
        label: "Fuel Delivery",
        value: "On Actuals"
      }, {
        icon: Wrench,
        label: "On-site minor repairs",
        value: "On Actuals"
      }, {
        icon: Car,
        label: "Taxi benefit",
        value: "On Actuals"
      }, {
        icon: Smartphone,
        label: "Power Bank Facility",
        value: "Covered"
      }, {
        icon: Droplets,
        label: "Drinking Water Bottle",
        value: "Covered"
      }, {
        icon: MessageSquare,
        label: "Relay or urgent messages",
        value: "Covered"
      }, {
        icon: Clock,
        label: "Cooling Period",
        value: "72 Hours"
      }],
      pricingPlans: [{
        duration: "One Year Plan",
        price: "699/-",
        tax: "(Including Tax)"
      }, {
        duration: "Two Years Plan",
        price: "1299/-",
        tax: "(Including Tax)"
      }, {
        duration: "Three Years Plan",
        price: "1699/-",
        tax: "(Including Tax)"
      }]
    },
    "freedom-mechanical": {
      planDetails: [{
        icon: Shield,
        label: "Coverage Radius",
        value: "Pan India"
      }, {
        icon: MapPin$1,
        label: "Nearest Authorised Dealer Towing(annually)",
        value: "On Actuals"
      }, {
        icon: MapPin$1,
        label: "Choice Dealer Towing(annually)",
        value: "On Actuals"
      }, {
        icon: Wrench,
        label: "Free Choice Towing",
        value: "On Actuals"
      }, {
        icon: Battery,
        label: "Battery Jump Start",
        value: "Covered"
      }, {
        icon: Wrench,
        label: "Flat tyre assistance",
        value: "Covered"
      }, {
        icon: Shield,
        label: "Locked/lost key",
        value: "Covered"
      }, {
        icon: Truck,
        label: "Fuel Delivery",
        value: "Only Delivery is free not fuel cost"
      }, {
        icon: Wrench,
        label: "On-site minor repairs",
        value: "Covered"
      }, {
        icon: Car,
        label: "Taxi benefit",
        value: "On Actuals"
      }, {
        icon: Smartphone,
        label: "Power Bank Facility",
        value: "Covered"
      }, {
        icon: Droplets,
        label: "Drinking Water Bottle",
        value: "Covered"
      }, {
        icon: MessageSquare,
        label: "Relay or urgent messages",
        value: "Covered"
      }, {
        icon: Clock,
        label: "Cooling Period",
        value: "48 Hours"
      }],
      pricingPlans: [{
        duration: "One Year Plan",
        price: "299/-",
        tax: "(Including Tax)"
      }, {
        duration: "Two Years Plan",
        price: "549/-",
        tax: "(Including Tax)"
      }, {
        duration: "Three Years Plan",
        price: "849/-",
        tax: "(Including Tax)"
      }]
    },
    "basic-plan": {
      planDetails: [{
        icon: Shield,
        label: "Coverage Radius",
        value: "Pan India"
      }, {
        icon: MapPin$1,
        label: "Nearest Authorised Dealer Towing(annually)",
        value: "Unlimited Kms"
      }, {
        icon: MapPin$1,
        label: "Choice Dealer Towing(annually)",
        value: "1 Time"
      }, {
        icon: Wrench,
        label: "Free Choice Towing",
        value: "Up to 50 kms"
      }, {
        icon: Battery,
        label: "Battery Jump Start",
        value: "Covered"
      }, {
        icon: Wrench,
        label: "Flat tyre assistance",
        value: "Covered"
      }, {
        icon: Shield,
        label: "Locked/lost key",
        value: "Covered"
      }, {
        icon: Truck,
        label: "Fuel Delivery",
        value: "On Actuals"
      }, {
        icon: Wrench,
        label: "On-site minor repairs",
        value: "Covered"
      }, {
        icon: Car,
        label: "Taxi benefit",
        value: "On Actuals"
      }, {
        icon: Building,
        label: "Hotel Accommodation",
        value: "On Actuals"
      }, {
        icon: Smartphone,
        label: "Power Bank Facility",
        value: "Covered"
      }, {
        icon: Droplets,
        label: "Drinking Water Bottle",
        value: "Covered"
      }, {
        icon: MessageSquare,
        label: "Relay or urgent messages",
        value: "Covered"
      }, {
        icon: Clock,
        label: "Cooling Period",
        value: "72 Hours"
      }],
      pricingPlans: [{
        duration: "One Year Plan",
        price: "1199/-",
        tax: "(Including Tax)"
      }, {
        duration: "Two Years Plan",
        price: "2299/-",
        tax: "(Including Tax)"
      }, {
        duration: "Three Years Plan",
        price: "3299/-",
        tax: "(Including Tax)"
      }]
    },
    "standard-plan": {
      planDetails: [{
        icon: Shield,
        label: "Coverage Radius",
        value: "Pan India"
      }, {
        icon: MapPin$1,
        label: "Nearest Authorised Dealer Towing(annually)",
        value: "Unlimited"
      }, {
        icon: MapPin$1,
        label: "Choice Dealer Towing(annually)",
        value: "3 Times"
      }, {
        icon: Wrench,
        label: "Free Choice Workshop Towing",
        value: "Up to 100 kms"
      }, {
        icon: Battery,
        label: "Battery Jump Start",
        value: "Covered"
      }, {
        icon: Wrench,
        label: "Flat tyre assistance",
        value: "Covered"
      }, {
        icon: Shield,
        label: "Locked/lost key",
        value: "Covered"
      }, {
        icon: Truck,
        label: "Fuel Delivery",
        value: "Free up to 5 litres (max.1 time per year)"
      }, {
        icon: Wrench,
        label: "On-site minor repairs",
        value: "Covered"
      }, {
        icon: Car,
        label: "Taxi benefit",
        value: "Complimentary, up to 50 kms"
      }, {
        icon: Building,
        label: "Hotel Accommodation",
        value: "On Actuals"
      }, {
        icon: MessageSquare,
        label: "Relay or urgent messages",
        value: "Covered"
      }, {
        icon: Smartphone,
        label: "Power Bank facility For Mobile Charging",
        value: "Covered"
      }, {
        icon: Phone,
        label: "Assistance over phone",
        value: "Covered"
      }, {
        icon: Droplets,
        label: "Drinking Water Bottle",
        value: "Covered"
      }, {
        icon: Clock,
        label: "Cooling Period",
        value: "72 Hours"
      }],
      pricingPlans: [{
        duration: "One Year Plan",
        price: "1799/-",
        tax: "(Including Tax)"
      }, {
        duration: "Two Years Plan",
        price: "3499/-",
        tax: "(Including Tax)"
      }, {
        duration: "Three Years Plan",
        price: "4999/-",
        tax: "(Including Tax)"
      }]
    },
    "elite-plan": {
      planDetails: [{
        icon: Shield,
        label: "Coverage Radius",
        value: "Pan India"
      }, {
        icon: MapPin$1,
        label: "Nearest Authorised Dealer Towing(annually)",
        value: "Unlimited"
      }, {
        icon: MapPin$1,
        label: "Choice Dealer Towing(annually)",
        value: "3 Times"
      }, {
        icon: Wrench,
        label: "Free Towing",
        value: "Free Towing Up to 200 kms"
      }, {
        icon: Battery,
        label: "Battery Jump Start",
        value: "Covered"
      }, {
        icon: Wrench,
        label: "Flat tyre assistance",
        value: "Covered"
      }, {
        icon: Shield,
        label: "Locked/lost key",
        value: "Covered"
      }, {
        icon: Truck,
        label: "Fuel Delivery",
        value: "Free up to 5 litres (max.1 time per year)"
      }, {
        icon: Wrench,
        label: "On-site minor repairs",
        value: "Covered"
      }, {
        icon: Fuel,
        label: "Wrong Fuelling",
        value: "Covered"
      }, {
        icon: Car,
        label: "Taxi benefit",
        value: "Complimentary, up to 100 kms"
      }, {
        icon: CreditCard,
        label: "Gadget Repairing Cost (In Accident)",
        value: "Maximum 1000/- Rs"
      }, {
        icon: Shield,
        label: "Insurance case file charge (In Accident)",
        value: "Covered"
      }, {
        icon: Building,
        label: "Hotel Accommodation",
        value: "On Actuals"
      }, {
        icon: Smartphone,
        label: "Power Bank facility For Mobile Charging",
        value: "Covered"
      }, {
        icon: MessageSquare,
        label: "Relay or urgent messages",
        value: "Covered"
      }, {
        icon: Briefcase,
        label: "Onward Journey",
        value: "Covered"
      }, {
        icon: Map$2,
        label: "City route and map guidance",
        value: "Covered"
      }, {
        icon: Phone,
        label: "Assistance over phone",
        value: "Covered"
      }, {
        icon: Droplets,
        label: "Drinking Water Bottle",
        value: "Covered"
      }, {
        icon: Clock,
        label: "Cooling Period",
        value: "72 Hours"
      }],
      pricingPlans: [{
        duration: "One Year Plan",
        price: "2199/-",
        tax: "(Including Tax)"
      }, {
        duration: "Two Years Plan",
        price: "3999/-",
        tax: "(Including Tax)"
      }, {
        duration: "Three Years Plan",
        price: "5999/-",
        tax: "(Including Tax)"
      }]
    },
    "super-bike-premium": {
      planDetails: [{
        icon: Shield,
        label: "Coverage Radius",
        value: "Pan India"
      }, {
        icon: MapPin$1,
        label: "Nearest Authorised Dealer Towing(annually)",
        value: "Unlimited Kms"
      }, {
        icon: MapPin$1,
        label: "Choice Dealer Towing(annually)",
        value: "Free Towing Up to Unlimited Kms"
      }, {
        icon: Wrench,
        label: "Free Towing",
        value: "Up to Unlimited kms"
      }, {
        icon: Battery,
        label: "Battery Jump Start",
        value: "Covered"
      }, {
        icon: Wrench,
        label: "Flat tyre assistance",
        value: "Covered"
      }, {
        icon: Shield,
        label: "Locked/lost key",
        value: "Covered"
      }, {
        icon: Truck,
        label: "Fuel Delivery",
        value: "Free up to 5 litres (max.1 time per year)"
      }, {
        icon: Wrench,
        label: "On-site minor repairs",
        value: "Covered"
      }, {
        icon: Fuel,
        label: "Wrong Fuelling",
        value: "Covered"
      }, {
        icon: Car,
        label: "Taxi benefit",
        value: "Complimentary, up to 250 kms"
      }, {
        icon: CreditCard,
        label: "Gadget Repairing Cost (In Accident)",
        value: "Maximum 2000/- Rs"
      }, {
        icon: Shield,
        label: "Insurance case file charge (In Accident)",
        value: "Covered"
      }, {
        icon: Building,
        label: "Hotel Accommodation",
        value: "On Actuals"
      }, {
        icon: Heart,
        label: "Medical coordination",
        value: "Covered"
      }, {
        icon: Briefcase,
        label: "Onward Journey",
        value: "Covered"
      }, {
        icon: Smartphone,
        label: "Power Bank facility For Mobile Charging",
        value: "Covered"
      }, {
        icon: Map$2,
        label: "City route and map guidance",
        value: "Covered"
      }, {
        icon: MessageSquare,
        label: "Relay or urgent messages",
        value: "Covered"
      }, {
        icon: Phone,
        label: "Assistance over phone",
        value: "Covered"
      }, {
        icon: Droplets,
        label: "Drinking Water Bottle",
        value: "Covered"
      }, {
        icon: Clock,
        label: "Cooling Period",
        value: "72 Hours"
      }],
      pricingPlans: [{
        duration: "One Year Plan",
        price: "3999/-",
        tax: "(Including Tax)"
      }, {
        duration: "Two Years Plan",
        price: "6999/-",
        tax: "(Including Tax)"
      }, {
        duration: "Three Years Plan",
        price: "10999/-",
        tax: "(Including Tax)"
      }]
    },
    "super-bike-ev-premium": {
      planDetails: [{
        icon: Shield,
        label: "Coverage Radius",
        value: "Pan India"
      }, {
        icon: MapPin$1,
        label: "Nearest Authorised Dealer Towing(annually)",
        value: "Free Towing up to Unlimited kms"
      }, {
        icon: MapPin$1,
        label: "Choice Dealer Towing(annually)",
        value: "Free Towing up to Unlimited kms"
      }, {
        icon: Wrench,
        label: "Free Towing",
        value: "Up to Unlimited kms"
      }, {
        icon: Battery,
        label: "Battery Jump Start",
        value: "Covered"
      }, {
        icon: Wrench,
        label: "Flat tyre assistance",
        value: "Covered"
      }, {
        icon: Shield,
        label: "Locked/lost key",
        value: "Covered"
      }, {
        icon: Wrench,
        label: "On-site minor repairs",
        value: "Covered"
      }, {
        icon: Car,
        label: "Taxi benefit",
        value: "Complimentary, up to 250 kms"
      }, {
        icon: CreditCard,
        label: "Gadget Repairing Cost (In Accident)",
        value: "Maximum 2000/- Rs"
      }, {
        icon: Shield,
        label: "Insurance case file charge (In Accident)",
        value: "Covered"
      }, {
        icon: TruckElectric,
        label: "EV Repatriation Service",
        value: "Covered(Only One Time)"
      }, {
        icon: Building,
        label: "Hotel Accommodation",
        value: "Covered"
      }, {
        icon: Heart,
        label: "Medical coordination",
        value: "Covered"
      }, {
        icon: Briefcase,
        label: "Onward Journey",
        value: "Covered"
      }, {
        icon: Smartphone,
        label: "Power Bank facility For Mobile Charging",
        value: "Covered"
      }, {
        icon: Map$2,
        label: "City route and map guidance",
        value: "Covered"
      }, {
        icon: MessageSquare,
        label: "Relay or urgent messages",
        value: "Covered"
      }, {
        icon: Phone,
        label: "Assistance over phone",
        value: "Covered"
      }, {
        icon: Droplets,
        label: "Drinking Water Bottle",
        value: "Covered"
      }, {
        icon: Clock,
        label: "Cooling Period",
        value: "72 Hours"
      }],
      pricingPlans: [{
        duration: "One Year Plan",
        price: "4999/-",
        tax: "(Including Tax)"
      }, {
        duration: "Two Years Plan",
        price: "8999/-",
        tax: "(Including Tax)"
      }, {
        duration: "Three Years Plan",
        price: "11999/-",
        tax: "(Including Tax)"
      }]
    }
  }
};

export const PHONE_DISPLAY = "95122 45678";

export const SITE_URL = "https://hindustanassistance.in";

export const formatPrice = e => `₹${parseInt(e.replace(/[^\d]/g, ""), 10).toLocaleString("en-IN")}`;

export const carPlans = planData["4-wheeler-car"];

export const planHighlights = {
  "freedom-towing": ["Pan India coverage", "Unlimited nearest dealer towing", "Choice dealer towing — 1× per year", "24/7 helpline access", "Power bank & drinking water", "72 hours cooling period"],
  "basic-plan": ["Pan India coverage", "Unlimited nearest dealer towing", "Battery jump start — covered", "Flat tyre assistance — covered", "Locked / lost key — covered", "On-site minor repairs — covered"],
  "standard-plan": ["Everything in Basic Plan", "Choice dealer towing — 3× per year", "Free fuel up to 5 litres (1×/year)", "Taxi benefit up to 50 kms", "Assistance over phone", "Power bank for mobile charging"]
};

export const planMeta = [{
  key: "freedom-towing",
  name: "Freedom Towing Plan",
  tagline: "Just need towing? This is your plan.",
  featured: !1,
  cta: "Choose Towing Plan",
  variant: "secondary"
}, {
  key: "basic-plan",
  name: "Basic RSA Plan",
  tagline: "Essential roadside protection for daily drivers.",
  featured: !1,
  cta: "Choose Basic Plan",
  variant: "secondary"
}, {
  key: "standard-plan",
  name: "Standard RSA Plan",
  tagline: "Full roadside protection — every scenario.",
  featured: !0,
  badge: "Most Popular",
  cta: "Get Full Coverage →",
  variant: "primary"
}];


export const TOLL_FREE = "18002121833";

export const TOLL_FREE_DISPLAY = "1800 2121 833";

export const buildPageSchema = ({
  title: e,
  description: t,
  faqs: s,
  pageUrl: i = SITE_URL,
  breadcrumbName: o = "24/7 Roadside Assistance India",
  serviceName: l = "24/7 Roadside Assistance Plans"
}) => [{
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Hindustan Assistance",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/icons/favicon.png`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+91-${PHONE_DISPLAY.replace(/\s/g, "")}`,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"]
  }
}, {
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: "Hindustan Assistance",
  image: `${SITE_URL}/assets/icons/favicon.png`,
  url: SITE_URL,
  telephone: `+91-${PHONE_DISPLAY.replace(/\s/g, "")}`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN"
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59"
  },
  areaServed: {
    "@type": "Country",
    name: "India"
  }
}, {
  "@type": "Service",
  "@id": `${i}#service`,
  name: l,
  provider: {
    "@id": `${SITE_URL}/#organization`
  },
  areaServed: {
    "@type": "Country",
    name: "India"
  },
  serviceType: ["Car Breakdown Services", "Two Wheeler Breakdown Services", "Car Towing Services", "Flatbed Towing Services", "Accident Vehicle Towing Services"],
  description: t
}, {
  "@type": "WebPage",
  "@id": `${i}#webpage`,
  url: i,
  name: e,
  description: t,
  isPartOf: {
    "@id": `${SITE_URL}/#organization`
  },
  about: {
    "@id": `${i}#service`
  }
}, {
  "@type": "BreadcrumbList",
  "@id": `${i}#breadcrumb`,
  itemListElement: [{
    "@type": "ListItem",
    position: 1,
    name: "Home",
    item: SITE_URL
  }, {
    "@type": "ListItem",
    position: 2,
    name: o,
    item: i
  }]
}, {
  "@type": "FAQPage",
  "@id": `${i}#faq`,
  mainEntity: s.map(u => ({
    "@type": "Question",
    name: u.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: u.answer
    }
  }))
}];

export const SEO_TITLE = "HRA — 24/7 Roadside Assistance Across India | Plans from ₹699/year";

export const SEO_DESCRIPTION = "Stranded on the road? HRA provides 24/7 roadside assistance across India. Towing, battery jumpstart, flat tyre, fuel delivery & more. Car plans from ₹699/year.";

export const services = [{
  icon: "🚛",
  title: "Towing Service",
  desc: "Nationwide towing to the nearest authorised service centre or dealership. Available day and night, across every state."
}, {
  icon: "🔋",
  title: "Battery Jumpstart",
  desc: "Dead battery? Our technicians reach you fast and get your vehicle started — no towing needed in most cases."
}, {
  icon: "🔧",
  title: "On-Site Minor Repairs",
  desc: "Minor mechanical issues fixed right where you're stuck. Our trained team carries tools to handle common breakdowns on the spot."
}, {
  icon: "🛞",
  title: "Flat Tyre Assistance",
  desc: "Tyre puncture on a highway? We'll replace it with your spare or arrange safe transport to the nearest tyre shop."
}, {
  icon: "⛽",
  title: "Emergency Fuel Delivery",
  desc: "Ran out of fuel in an unfamiliar area? We'll bring the right fuel to your location so you're back on the road quickly."
}, {
  icon: "🔑",
  title: "Key Lockout Assistance",
  desc: "Locked your keys inside the car? Our experts handle key lockouts without damaging your vehicle."
}, {
  icon: "🚕",
  title: "Taxi & Onward Journey",
  desc: "If your vehicle needs extended repair, we arrange alternative transport so your journey doesn't stop."
}, {
  icon: "🏥",
  title: "Medical & Urgent Support",
  desc: "In a medical emergency on the road, HRA coordinates urgent assistance and connects you to the right help immediately."
}, {
  icon: "📋",
  title: "Insurance Claim Assistance",
  desc: "Accident on the road? HRA helps you navigate the insurance claim process — at no additional charge to you."
}];

export const steps = [{
  num: "1",
  title: "Call HRA",
  desc: "Dial our toll-free number — available 24/7, 365 days a year including holidays."
}, {
  num: "2",
  title: "Share Location",
  desc: "Tell us exactly where you are. The more precise, the faster we reach you."
}, {
  num: "3",
  title: "We Dispatch Help",
  desc: "The nearest available technician or tow truck is dispatched immediately to your location."
}, {
  num: "4",
  title: "Back on the Road",
  desc: "Problem resolved on-site or your vehicle safely towed. You're moving again — with zero stress."
}];

export const plans = planMeta.map(e => {
  const s = carPlans[e.key].pricingPlans.find(o => o.duration.includes("One Year")),
    i = parseInt(s.price.replace(/[^\d]/g, ""), 10);
  return {
    ...e,
    price: formatPrice(s.price),
    monthly: `That's just ₹${Math.round(i / 12)}/month`,
    features: planHighlights[e.key]
  };
});

export const lowestPlanPrice = formatPrice(carPlans["freedom-towing"].pricingPlans[0].price);

export const vehicles = [{
  emoji: "🚗",
  label: "Sedan & Hatchback"
}, {
  emoji: "🚙",
  label: "SUV & MUV"
}, {
  emoji: "🏍️",
  label: "Motorbikes"
}, {
  emoji: "⚡",
  label: "Electric Vehicles"
}, {
  emoji: "🚐",
  label: "Vans & Minivans"
}, {
  emoji: "🚛",
  label: "Commercial Trucks"
}];

export const testimonials = [{
  quote: "My car broke down in Vapi, Gujarat. Called HRA and within 40 minutes the towing vehicle arrived. Outstanding service — fast and professional.",
  location: "Vapi, Gujarat"
}, {
  quote: "Broke down in Ahmedabad late at night. One call to HRA and they were there in 30 minutes. Didn't feel stranded even for a moment. Best RSA in India.",
  location: "Ahmedabad, Gujarat"
}, {
  quote: "My vehicle stopped suddenly at midnight on Songadh road. HRA came to my rescue at that hour. Great service, would recommend to every driver in India.",
  location: "Songadh, Gujarat"
}];

export const whyItems = [{
  icon: "⚡",
  title: "Fast Response. Every Time.",
  desc: "Our average response time is under 30 minutes. We track every case until you're safe."
}, {
  icon: "🗺️",
  title: "Pan-India Network",
  desc: "From metros to highways to remote areas — our network of professionals covers all of India."
}, {
  icon: "💰",
  title: "Honest, Affordable Pricing",
  desc: "No hidden charges. No fine print surprises. What you see is what you pay — always."
}, {
  icon: "🔧",
  title: "Trained Professionals Only",
  desc: "Every HRA technician is trained and equipped with modern tools for safe, effective assistance."
}, {
  icon: "👩",
  title: "Free Membership for Women Drivers",
  desc: "HRA is committed to road safety for all. Women drivers get complimentary membership support."
}, {
  icon: "📱",
  title: "Simple to Use. One Call.",
  desc: "No app required. No complicated process. Just call our toll-free number and we handle everything."
}];

export const trustBarItems = [{
  icon: "🏆",
  text: "India's Fastest-Growing RSA"
}, {
  icon: "📞",
  text: "Toll Free: 1800 2121 833"
}, {
  icon: "🛡️",
  text: "Plans Valid from Day 7"
}, {
  icon: "🚗",
  text: "Cars, Bikes, EVs & More"
}, {
  icon: "🇮🇳",
  text: "Pan-India Network"
}];

export const faqs = [{
  question: "When does my plan activate?",
  answer: "Your HRA plan activates 7 days after purchase. All benefits are fully available from Day 8 onwards."
}, {
  question: "What vehicles are eligible?",
  answer: "Any vehicle up to 7 years old is eligible — cars, SUVs, bikes, EVs, vans, and commercial vehicles. Vehicles older than 7 years are not eligible."
}, {
  question: "How do I request help during a breakdown?",
  answer: "Simply call our toll-free number 1800 2121 833 (or 0261-4390007 if toll-free is unavailable). You must be present with the vehicle when help arrives."
}, {
  question: "Does HRA work in bad weather or remote areas?",
  answer: "We operate across India in all conditions. During extreme weather, our priority is your personal safety first. Vehicle recovery may be delayed but is always followed through."
}, {
  question: "Can I use HRA for cross-state towing?",
  answer: "Yes. HRA covers cross-state towing within India. Your vehicle will be towed to the nearest authorised dealer or service centre in the destination state."
}, {
  question: "Is there a limit on how many times I can call?",
  answer: "HRA is designed for genuine emergencies. If requests are deemed excessive within one subscription year, further free services may be reviewed. Normal usage is always covered."
}];

export const PAGE_PATH = "/breakdown-towing-services-india";

export const Banner = ({
  img: e,
  content: t
}) => <section className="relative banner-section"><div className="relative w-full h-[300px] lg:h-[65vh]"><img src={e} alt="Banner" className="w-full h-full object-cover object-center" /><div className="absolute inset-0 bg-black/20" /><div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 translate-y-1/2 max-[780px]:bottom-[15%] max-[780px]:left-[10%] max-[780px]:translate-x-0 max-[780px]:translate-y-0"><h1 className="text-white text-[40px] font-semibold max-[780px]:text-[26px] max-[780px]:leading-[36px]">{t}</h1></div></div></section>;

export const SeoHead = ({
  title: e,
  description: t,
  keywords: s,
  ogImage: i = `${SITE_URL}/assets/icons/favicon.png`,
  schemaGraph: o = []
}) => {
  const l = typeof window < "u" ? window.location.href : SITE_URL;
  return <head><title>{e}</title><meta name="description" content={t} />{s && <meta name="keywords" content={s} />}<link rel="canonical" href={l} /><meta property="og:title" content={e} /><meta property="og:description" content={t} /><meta property="og:url" content={l} /><meta property="og:type" content="website" /><meta property="og:image" content={i} /><meta property="og:site_name" content="Hindustan Assistance" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={e} /><meta name="twitter:description" content={t} /><meta name="twitter:image" content={i} />{o.length > 0 && <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@graph": o
      })}</script>}</head>;
};