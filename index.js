class MenuItem {
    static totalItems = 0

    constructor(itemId, name, price) {
        this.itemId = itemId;
        this.name = name;
        this.price = price;

        MenuItem.totalItems++;
    }

    getDetails() {
        console.log(`${this.name} (ID: ${this.itemId}) - ${this.price}`);
    }

    updatePrice(newPrice) {
        this.price = newPrice;
        console.log(`${this.name} price updated to ${this.price}`);
    }

    static getTotalItems() {
        return MenuItem.totalItems;
    }
}


class Order {
    static totalOrders = 0

    constructor(orderId) {
        this.orderId = orderId;
        this.items = [];
        this.totalAmount = 0;

        Order.totalOrders++;
    }

    addItem(item) {
        this.items.push(item);
        console.log(`${item.name} added to order ${this.orderId}`);
    }

    calculateTotal() {
        this.totalAmount = this.items.reduce((sum, item) => sum + item.price, 0);
        console.log(`Total for order ${this.orderId}: ${this.totalAmount}`)
        return this.totalAmount;
    }

    static getTotalOrders() {
        return Order.totalOrders;
    }
}

const item1 = new MenuItem("MOO1", "Jollof Rice", 2500);
const item2 = new MenuItem("MOO2", "Fried Chicken", 3000);

item1.getDetails();
item2.getDetails();


const order1 = new Order ("0001");

order1.addItem(item1);
order1.addItem(item2);

order1.calculateTotal();

console.log(`Total menu items: ${MenuItem.getTotalItems()}`);
console.log(`Total orders made: ${Order.getTotalOrders()}`);