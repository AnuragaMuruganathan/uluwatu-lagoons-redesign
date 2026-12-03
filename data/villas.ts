export const bookingUrl =
  "https://book-directonline.com/properties/uluwatulagoonsretreatvillas?locale=en&currency=USD";

export const whatsappUrl = "https://wa.me/6282145505514";

export type Villa = {
  name: string;
  image: string;
  description: string;
  features: string[];
  booking: string;
};

const directBooking = "https://app-apac.thebookingbutton.com/reservations/uluwatulagoonsretreatvillas/";

export const villas: Villa[] = [
  {
    name: "The Oasis",
    image: "oasis",
    description: "A bright private villa arranged around a tranquil lagoon pool.",
    features: ["Three bedrooms", "Private pool", "Up to six guests"],
    booking: `${directBooking}681933?locale=en&currency=USD`,
  },
  {
    name: "The Bay",
    image: "bay",
    description: "Open-air living, tropical gardens and space to gather by the pool.",
    features: ["Three bedrooms", "Private pool", "Up to six guests"],
    booking: "https://book-directonline.com/properties/uluwatulagoonsretreatvillas?locale=en&items%5B0%5D%5Badults%5D=6&items%5B0%5D%5Bchildren%5D=0&items%5B0%5D%5Binfants%5D=0&items%5B0%5D%5BrateId%5D=680436&currency=USD",
  },
  {
    name: "The Boho",
    image: "boho",
    description: "Soft linens, relaxed interiors and a secluded poolside setting.",
    features: ["Three bedrooms", "Private pool", "Up to six guests"],
    booking: "https://book-directonline.com/properties/uluwatulagoonsretreatvillas?locale=en&items%5B0%5D%5Badults%5D=6&items%5B0%5D%5Bchildren%5D=0&items%5B0%5D%5Binfants%5D=0&items%5B0%5D%5BrateId%5D=681931&currency=USD",
  },
  {
    name: "The Breeze",
    image: "breeze",
    description: "Natural textures and breezy spaces made for unhurried days.",
    features: ["Three bedrooms", "Private pool", "Up to six guests"],
    booking: `${directBooking}681930?locale=en&currency=USD`,
  },
  {
    name: "The Tide",
    image: "tide",
    description: "A characterful tropical hideaway with generous indoor-outdoor living.",
    features: ["Three bedrooms", "Private pool", "Up to six guests"],
    booking: `${directBooking}681944?locale=en&currency=USD`,
  },
  {
    name: "The Serene",
    image: "serene",
    description: "A peaceful villa where traditional details meet modern comfort.",
    features: ["Three bedrooms", "Private pool", "Up to six guests"],
    booking: `${directBooking}681935?locale=en&currency=USD`,
  },
  {
    name: "The Shack",
    image: "shack",
    description: "An intimate one-bedroom villa for a quiet escape for two.",
    features: ["One bedroom", "Private pool", "Up to two guests"],
    booking: bookingUrl,
  },
];
