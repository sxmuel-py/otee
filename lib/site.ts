export const siteConfig = {
  name: "OTEE AUTOS",
  url: "https://otee-autos.example",
  description:
    "Simple and premium car rental service in Lagos with clean cars, flexible rates, quick WhatsApp booking, and easy access for daily, weekly, or monthly rentals.",
  phoneDisplay: "+234 812 345 6789",
  phoneHref: "tel:+2348123456789",
  whatsappDisplay: "+234 812 345 6789",
  whatsappHref:
    "https://wa.me/2348123456789?text=Hello%20OTEE%20AUTOS%2C%20I%20want%20to%20book%20a%20rental%20car.",
  email: "bookings@oteeautos.com",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos",
  hours: "Mon - Sat: 9:00 AM - 6:00 PM",
  socialLinks: {
    instagram: "#",
    facebook: "#",
    x: "#",
  },
  stats: [
    { label: "Rental bookings", value: "500+" },
    { label: "Happy clients", value: "300+" },
    { label: "Available support", value: "7 days" },
  ],
};

export const bodyTypes = ["SUV", "Sedan", "Luxury", "Affordable", "Compact"] as const;
