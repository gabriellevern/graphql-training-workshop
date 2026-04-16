import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema.js";
import { resolvers } from "./resolvers.js";

// Création du serveur Apollo
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Démarrage du serveur
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`
🚀 Serveur GraphQL prêt !
📍 URL     : ${url}
🛝 Sandbox : ${url} (ouvrez dans votre navigateur)
`);
