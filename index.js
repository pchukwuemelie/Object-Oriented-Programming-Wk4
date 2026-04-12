class MenuItem {
    static totalItems = 0

    // Private fileds
    #itemId;
    #name;
    #price;

    constructor(itemId, name, price) {
        this.#itemId = itemId;
        this.#name = name;
        this.#price = price;

        MenuItem.totalItems++;
    }

    // Getters
    get itemId() {
        return this.#itemId;
    }

    get name() {
        return this.#name;
    }

    get price() {
        return this.#price;
    }

    // Setter with validation
    set price(newPrice) {
        if (newPrice > 0) {
            this.#price = newPrice;
        } else {
            console.log("Invalid Price")
        }
    }

    getDetails() {
        console.log(`${this.#name} (ID: ${this.#itemId}) - ${this.#price}`);
    }


    static getTotalItems() {
        return MenuItem.totalItems;
    }
}

// ---Order Class---

class Order {
    static totalOrders = 0

    // Private fields
    #orderId;
    #items;
    #totalAmount;

    constructor(orderId) {
        this.#orderId = orderId;
        this.#items = [];
        this.#totalAmount = 0;

        Order.totalOrders++;
    }

    get orderId() {
        return this.#orderId;
    }

    addItem(item) {
        this.#items.push(item);
        console.log(`${item.name} added to order ${this.#orderId}`);
    }

    calculateTotal() {
        this.#totalAmount = this.#items.reduce(
            (sum, item) => sum + item.price,
            0
        );        
        return this.#totalAmount;
    }

    getSummary() {
        return (`Order ${this.#orderId} total: ${this.calculateTotal()}`);
    }

    static getTotalOrders() {
        return Order.totalOrders;
    }
}

// ---Subclass: OnlineOrder---

class OnlineOrder extends Order {
    #deliveryAddress;

    constructor(orderId, deliveryAddress) {
        super(orderId);
        this.#deliveryAddress = deliveryAddress;
    }

    get deliveryAddress() {
        return this.#deliveryAddress;
    }

    getSummary() {
        return `${super.getSummary()} | Delivery to: ${this.#deliveryAddress}`;
    }

}

const rice = new MenuItem("MOO1", "Jollof Rice", 2500);
const chicken = new MenuItem("MOO2", "Fried Chicken", 3000);


const order1 = new Order ("0001");
order1.addItem(rice);
order1.addItem(chicken);

const order2 = new OnlineOrder("0002", "Abakpa Nike, Enugu");
order2.addItem(rice);

console.log(order1.getSummary());
console.log(order2.getSummary());

console.log(`Total items: ${MenuItem.getTotalItems()}`);
console.log(`Total orders: ${Order.getTotalOrders()}`);