export const siteConfig = {
  name: "OTEE AUTOS",
  url: "https://otee-autos.example",
  description:
    "Premium dealership website for trusted pre-owned and luxury vehicles in Lagos, with transparent pricing, curated inventory, and a smooth buying experience.",
  phoneDisplay: "+234 812 345 6789",
  phoneHref: "tel:+2348123456789",
  whatsappDisplay: "+234 812 345 6789",
  whatsappHref:
    "https://wa.me/2348123456789?text=Hello%20OTEE%20AUTOS%2C%20I%27m%20interested%20in%20one%20of%20your%20vehicles.",
  email: "sales@oteeautos.com",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos",
  hours: "Mon - Sat: 9:00 AM - 6:00 PM",
  socialLinks: {
    instagram: "#",
    facebook: "#",
    x: "#",
  },
  stats: [
    { label: "Vehicles sold", value: "320+" },
    { label: "Satisfied clients", value: "250+" },
    { label: "Verified quality checks", value: "45-point" },
  ],
};

export const bodyTypes = ["SUV", "Sedan", "Luxury", "Affordable", "Compact"] as const;
