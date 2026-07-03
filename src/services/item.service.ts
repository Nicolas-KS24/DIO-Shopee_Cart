import type { Item } from "../models/item.model.js";

export class ItemService {
  // Cria um item calculando o subtotal de forma isolada
  public async createItem(name: string, price: number, quantity: number): Promise<Item> {
    return {
      name,
      price,
      quantity,
      subtotal: price * quantity
    };
  }
}