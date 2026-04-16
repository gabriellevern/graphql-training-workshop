// Les resolvers — fonctions qui "remplissent" chaque champ du schéma
// Chaque resolver reçoit : (parent, args, context, info)

import { users, hosts, properties, bookings, reviews } from "../data/db.js";

export const resolvers = {
  // ─────────────────────────────────────────
  // QUERIES
  // ─────────────────────────────────────────
  Query: {
    // Logements
    properties: () => properties,
    property: (_, { id }) => properties.find((p) => p.id === id),

    // Hôtes
    hosts: () => hosts,
    host: (_, { id }) => hosts.find((h) => h.id === id),

    // Utilisateurs
    users: () => users,
    user: (_, { id }) => users.find((u) => u.id === id),

    // Réservations
    bookings: () => bookings,
    booking: (_, { id }) => bookings.find((b) => b.id === id),

    // Avis
    reviews: () => reviews,
  },

  // ─────────────────────────────────────────
  // RESOLVERS IMBRIQUÉS — Property
  // ─────────────────────────────────────────
  Property: {
    host: (property) => hosts.find((h) => h.id === property.hostId),
    bookings: (property) =>
      bookings.filter((b) => b.propertyId === property.id),
    reviews: (property) => reviews.filter((r) => r.propertyId === property.id),
  },

  // ─────────────────────────────────────────
  // RESOLVERS IMBRIQUÉS — Host
  // ─────────────────────────────────────────
  Host: {
    properties: (host) => properties.filter((p) => p.hostId === host.id),
  },

  // ─────────────────────────────────────────
  // RESOLVERS IMBRIQUÉS — Booking
  // ─────────────────────────────────────────
  Booking: {
    property: (booking) => properties.find((p) => p.id === booking.propertyId),
    user: (booking) => users.find((u) => u.id === booking.userId),
  },

  // ─────────────────────────────────────────
  // RESOLVERS IMBRIQUÉS — Review
  // ─────────────────────────────────────────
  Review: {
    property: (review) => properties.find((p) => p.id === review.propertyId),
    user: (review) => users.find((u) => u.id === review.userId),
  },

  // ─────────────────────────────────────────
  // RESOLVERS IMBRIQUÉS — User
  // ─────────────────────────────────────────
  User: {
    bookings: (user) => bookings.filter((b) => b.userId === user.id),
    reviews: (user) => reviews.filter((r) => r.userId === user.id),
  },

  // ─────────────────────────────────────────
  // MUTATIONS — Session 3
  // ─────────────────────────────────────────
  Mutation: {
    // Créer une réservation
    createBooking: (_, { propertyId, userId, checkIn, checkOut }) => {
      const property = properties.find((p) => p.id === propertyId);
      if (!property) throw new Error(`Propriété ${propertyId} introuvable`);

      const user = users.find((u) => u.id === userId);
      if (!user) throw new Error(`Utilisateur ${userId} introuvable`);

      // Calcul simpliste du prix total (nb de nuits × prix/nuit)
      const nights =
        (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
      const totalPrice = nights * property.pricePerNight;

      const newBooking = {
        id: `b${bookings.length + 1}`,
        propertyId,
        userId,
        checkIn,
        checkOut,
        totalPrice,
      };

      bookings.push(newBooking);
      return newBooking;
    },

    // Ajouter un avis
    addReview: (_, { propertyId, userId, rating, comment }) => {
      const property = properties.find((p) => p.id === propertyId);
      if (!property) throw new Error(`Propriété ${propertyId} introuvable`);

      const user = users.find((u) => u.id === userId);
      if (!user) throw new Error(`Utilisateur ${userId} introuvable`);

      if (rating < 1 || rating > 5)
        throw new Error("La note doit être entre 1 et 5");

      const newReview = {
        id: `r${reviews.length + 1}`,
        propertyId,
        userId,
        rating,
        comment,
      };

      reviews.push(newReview);
      return newReview;
    },
  },
};
