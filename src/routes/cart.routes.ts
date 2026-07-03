import { CartController } from "../controllers/cart.controller.js";
import type { Item } from "../models/item.model.js";

export class CartRoutes {
    private cartController: CartController;

    constructor() {
        this.cartController = new CartController();
    }

    // Simulação de chamadas aos endpoints da API do Carrinho
    public async triggerCartSimulation(): Promise<void> {
        // Banco de dados em memória (Mock) baseado no Modelo
        let shopeeCart: Item[] = [];

        console.log("🎬 A iniciar simulação do ecossistema do Carrinho...");

        // Adicionando Itens (Simulando POST /cart/add)
        await this.cartController.handleAddItem(shopeeCart, "Hotwheels Batmobile", 19.99, 2);
        await this.cartController.handleAddItem(shopeeCart, "Alan Wake 2 PS5", 349.99, 1);

        await this.cartController.displayCartSystem(shopeeCart);

        // Diminuindo quantidade (Simulando POST /cart/remove-quantity)
        console.log("\n⚠️ A remover 1 unidade de 'Hotwheels Batmobile'...");

        const targetItem = shopeeCart[0];
        if (targetItem) {
            await this.cartController.handleRemoveItem(shopeeCart, targetItem);
        }

        await this.cartController.displayCartSystem(shopeeCart);

        // Deletando item (Simulando DELETE /cart/delete/:name)
        console.log("\n🗑️ A eliminar 'Alan Wake 2 PS5' do carrinho...");
        shopeeCart = await this.cartController.handleDeleteItem(shopeeCart, "Alan Wake 2 PS5");

        await this.cartController.displayCartSystem(shopeeCart);
    }
}