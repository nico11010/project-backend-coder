import fs from "fs";
import path from "path";

export default class CartManager {
  constructor(filePath) {
    this.path = filePath;

    if (!fs.existsSync(this.path)) {
      fs.writeFileSync(this.path, JSON.stringify([], null, 2));
    }
  }

  async getCarts() {
    const data = await fs.promises.readFile(this.path, "utf-8");
    return JSON.parse(data);
  }

  async getCartById(cid) {
    const carts = await this.getCarts();
    return carts.find((c) => c.id == cid);
  }

  async createCart() {
    const carts = await this.getCarts();

    const newCart = {
      id: carts.length ? carts[carts.length - 1].id + 1 : 1,
      products: [],
    };

    carts.push(newCart);

    await fs.promises.writeFile(this.path, JSON.stringify(carts, null, 2));

    return newCart;
  }

  async addProductToCart(cid, pid) {
    const carts = await this.getCarts();

    const cartIndex = carts.findIndex((c) => c.id == cid);
    if (cartIndex === -1) return null;

    const productIndex = carts[cartIndex].products.findIndex(
      (p) => p.product == pid,
    );

    if (productIndex === -1) {
      carts[cartIndex].products.push({
        product: pid,
        quantity: 1,
      });
    } else {
      carts[cartIndex].products[productIndex].quantity++;
    }

    await fs.promises.writeFile(this.path, JSON.stringify(carts, null, 2));

    return carts[cartIndex];
  }
}
