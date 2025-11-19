class Product {
    constructor(name, price, stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    // 增加库存
    addStock(quantity) {
        this.stock += quantity;
    }

    // 减少库存
    reduceStock(quantity) {
        this.stock -= quantity;
    }
}