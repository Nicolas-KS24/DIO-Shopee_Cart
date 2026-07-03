import type { Item } from "../models/item.model.js";

export class CartService {
  // Adiciona item ao carrinho
  public async addItem(userCart: Item[], newItem: Item): Promise<void> {
    userCart.push(newItem);
  }

  // Calcula o total do carrinho
  public async calculateTotal(userCart: Item[]): Promise<number> {
    return userCart.reduce((total, item) => total + item.subtotal, 0);
  }

  // Elimina um item do carrinho pelo nome
  public async deleteItem(userCart: Item[], name: string): Promise<Item[]> {
    const index = userCart.findIndex((item) => item.name === name);
    if (index !== -1) {
      userCart.splice(index, 1);
    }
    return userCart;
  }

  // Remove uma quantidade de um item (ou elimina se chegar a 0)
  public async removeItem(userCart: Item[], item: Item): Promise<void> {
    const indexFound = userCart.findIndex((p) => p.name === item.name);

    if (indexFound === -1) return;

    // Extrai o item de forma segura para satisfazer o noUncheckedIndexedAccess
    const currentItem = userCart[indexFound];
    if (!currentItem) return;

    if (currentItem.quantity > 1) {
      currentItem.quantity -= 1;
      currentItem.subtotal = currentItem.price * currentItem.quantity;
      return;
    }

    if (currentItem.quantity === 1) {
      userCart.splice(indexFound, 1);
    }
  }
}