class SellingMachine {
    constructor() {
        this.products = [];
    }

    // 添加商品
    addProduct(product) {
        this.products.push(product);
    }

    // 列出所有商品
    listProducts() {
        return this.products.map(product => ({
            name: product.name,
            price: product.price,
            stock: product.stock
        }));
    }

    // 补货
    restockProduct(name, quantity) {
        const product = this.products.find(p => p.name === name);
        if (product) {
            product.addStock(quantity);
            return true;
        }
        return false;
    }

    // 销售商品
    sellProduct(name, quantity, amount) {
        const product = this.products.find(p => p.name === name);
        if (!product) {
            return { success: false, message: "商品不存在" };
        }
        if (product.stock < quantity) {
            return { success: false, message: "库存不足" };
        }
        const totalPrice = product.price * quantity;
        if (amount < totalPrice) {
            return { success: false, message: "金额不足" };
        }
        product.reduceStock(quantity);
        return { success: true, change: amount - totalPrice };
    }
}