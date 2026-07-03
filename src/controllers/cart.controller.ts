import { CartService } from "../services/cart.service.js";
import { ItemService } from "../services/item.service.js";
import type { Item } from "../models/item.model.js";

export class CartController {
  private cartService: CartService;
  private itemService: ItemService;

  constructor() {
    this.cartService = new CartService();
    this.itemService = new ItemService();
  }

  // Orquestra a adição de um novo item
  public async handleAddItem(cart: Item[], name: string, price: number, quantity: number): Promise<void> {
    const item = await this.itemService.createItem(name, price, quantity);
    await this.cartService.addItem(cart, item);
  }

  // Orquestra a remoção parcial de um item
  public async handleRemoveItem(cart: Item[], item: Item): Promise<void> {
    await this.cartService.removeItem(cart, item);
  }

  // Orquestra a eliminação completa de um item
  public async handleDeleteItem(cart: Item[], name: string): Promise<Item[]> {
    return await this.cartService.deleteItem(cart, name);
  }

  // Exibe o estado atual e o total do carrinho no ecrã (Console)
  public async displayCartSystem(cart: Item[]): Promise<void> {
    console.log("\n🛒 SHOPEE CART OPERATIONS:");
    cart.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | Subtotal: R$ ${item.subtotal}`);
    });

    const total = await this.cartService.calculateTotal(cart);
    console.log(`\n💰 SHOPEE CART TOTAL: R$ ${total}`);
  }
}