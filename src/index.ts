import { CartRoutes } from "./routes/cart.routes.js";

async function main() {
  const cartRoutes = new CartRoutes();
  await cartRoutes.triggerCartSimulation();
}

main().catch((err) => console.error("Erro na execução da aplicação:", err));