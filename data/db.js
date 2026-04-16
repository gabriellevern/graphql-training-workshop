// Base de données fictive — données en mémoire
// Domaine : plateforme de location courte durée (style Airbnb)

export const users = [
  { id: "u1", name: "Alice Martin", email: "alice@example.com" },
  { id: "u2", name: "Bob Dupont", email: "bob@example.com" },
  { id: "u3", name: "Clara Petit", email: "clara@example.com" },
  { id: "u4", name: "David Leroy", email: "david@example.com" },
];

export const hosts = [
  {
    id: "h1",
    name: "Sophie Bernard",
    email: "sophie@example.com",
    bio: "Parisienne passionnée par l'accueil et la déco.",
  },
  {
    id: "h2",
    name: "Marc Fontaine",
    email: "marc@example.com",
    bio: "Propriétaire de plusieurs appartements à Lyon.",
  },
  {
    id: "h3",
    name: "Ingrid Hansen",
    email: "ingrid@example.com",
    bio: "J'adore faire découvrir Bordeaux à mes voyageurs.",
  },
];

export const properties = [
  {
    id: "p1",
    title: "Appartement lumineux — Marais, Paris",
    description:
      "Bel appartement au cœur du Marais, proche des musées et restaurants.",
    city: "Paris",
    pricePerNight: 120,
    hostId: "h1",
  },
  {
    id: "p2",
    title: "Studio cosy — Montmartre, Paris",
    description:
      "Petit studio avec vue sur les toits de Paris, idéal pour un séjour romantique.",
    city: "Paris",
    pricePerNight: 85,
    hostId: "h1",
  },
  {
    id: "p3",
    title: "Loft moderne — Presqu'île, Lyon",
    description:
      "Grand loft industriel en plein centre de Lyon, à deux pas des bouchons lyonnais.",
    city: "Lyon",
    pricePerNight: 95,
    hostId: "h2",
  },
  {
    id: "p4",
    title: "Maison avec jardin — Bordeaux",
    description: "Maison de ville avec jardin privatif, proche des vignobles.",
    city: "Bordeaux",
    pricePerNight: 150,
    hostId: "h3",
  },
];

export const bookings = [
  {
    id: "b1",
    propertyId: "p1",
    userId: "u1",
    checkIn: "2025-06-01",
    checkOut: "2025-06-07",
    totalPrice: 720,
  },
  {
    id: "b2",
    propertyId: "p3",
    userId: "u2",
    checkIn: "2025-07-10",
    checkOut: "2025-07-14",
    totalPrice: 380,
  },
  {
    id: "b3",
    propertyId: "p4",
    userId: "u3",
    checkIn: "2025-08-01",
    checkOut: "2025-08-05",
    totalPrice: 600,
  },
];

export const reviews = [
  {
    id: "r1",
    propertyId: "p1",
    userId: "u1",
    rating: 5,
    comment:
      "Appartement magnifique, hôte très accueillante. Je recommande vivement !",
  },
  {
    id: "r2",
    propertyId: "p1",
    userId: "u2",
    rating: 4,
    comment:
      "Très bon séjour, emplacement parfait. Juste un peu bruyant la nuit.",
  },
  {
    id: "r3",
    propertyId: "p3",
    userId: "u2",
    rating: 5,
    comment: "Loft superbe, très bien équipé. Marc est un hôte au top !",
  },
  {
    id: "r4",
    propertyId: "p4",
    userId: "u3",
    rating: 4,
    comment:
      "Maison charmante, le jardin est un vrai plus. Bordeaux est magnifique.",
  },
];
