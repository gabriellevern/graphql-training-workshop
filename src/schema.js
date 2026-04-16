// Le schéma GraphQL — SDL (Schema Definition Language)
// Domaine : plateforme de location courte durée

export const typeDefs = `#graphql

  # Un utilisateur (voyageur)
  type User {
    id: ID!
    name: String!
    email: String!
    bookings: [Booking!]!
    reviews: [Review!]!
  }

  # Un hôte (propriétaire)
  type Host {
    id: ID!
    name: String!
    email: String!
    bio: String
    properties: [Property!]!
  }

  # Un logement
  type Property {
    id: ID!
    title: String!
    description: String
    city: String!
    pricePerNight: Int!
    host: Host!
    bookings: [Booking!]!
    reviews: [Review!]!
  }

  # Une réservation
  type Booking {
    id: ID!
    property: Property!
    user: User!
    checkIn: String!
    checkOut: String!
    totalPrice: Int!
  }

  # Un avis
  type Review {
    id: ID!
    property: Property!
    user: User!
    rating: Int!
    comment: String
  }

  # Les queries disponibles (points d'entrée en lecture)
  type Query {
    # Logements
    properties: [Property!]!
    property(id: ID!): Property

    # Hôtes
    hosts: [Host!]!
    host(id: ID!): Host

    # Utilisateurs
    users: [User!]!
    user(id: ID!): User

    # Réservations
    bookings: [Booking!]!
    booking(id: ID!): Booking

    # Avis
    reviews: [Review!]!
  }

  # Les mutations (écriture) — à implémenter lors de la session 3
  type Mutation {
    # Créer une réservation
    createBooking(
      propertyId: ID!
      userId: ID!
      checkIn: String!
      checkOut: String!
    ): Booking!

    # Ajouter un avis
    addReview(
      propertyId: ID!
      userId: ID!
      rating: Int!
      comment: String
    ): Review!
  }
`;
