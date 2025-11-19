const machine = new SellingMachine();

// 初始化商品
machine.addProduct(new Product("可乐", 3, 10));
machine.addProduct(new Product("雪碧", 3, 10));
machine.addProduct(new Product("矿泉水", 2, 20));

// 更新商品列表显示
function updateProductList() {
    const productsList = document.getElementById('products');
    productsList.innerHTML = '';
    machine.listProducts().forEach(product => {
        const li = document.createElement('li');
        li.textContent = `${product.name} - 价格: ${product.price}元 - 库存: ${product.stock}`;
        productsList.appendChild(li);
    });
}

// 补货
function restock() {
    const name = document.getElementById('restock-name').value;
    const quantity = parseInt(document.getElementById('restock-quantity').value);
    if (name && quantity > 0) {
        const success = machine.restockProduct(name, quantity);
        if (success) {
            document.getElementById('message').textContent = `补货成功: ${name} 增加了 ${quantity} 个库存`;
            updateProductList();
        } else {
            document.getElementById('message').textContent = `补货失败: 商品 ${name} 不存在`;
        }
    } else {
        document.getElementById('message').textContent = "请输入有效的商品名称和数量";
    }
}

// 销售
function sell() {
    const name = document.getElementById('sell-name').value;
    const quantity = parseInt(document.getElementById('sell-quantity').value);
    const amount = parseInt(document.getElementById('sell-amount').value);
    if (name && quantity > 0 && amount > 0) {
        const result = machine.sellProduct(name, quantity, amount);
        if (result.success) {
            document.getElementById('message').textContent = `销售成功! 找零: ${result.change}元`;
            updateProductList();
        } else {
            document.getElementById('message').textContent = `销售失败: ${result.message}`;
        }
    } else {
        document.getElementById('message').textContent = "请输入有效的商品名称、数量和金额";
    }
}

// 初始化页面
updateProductList();