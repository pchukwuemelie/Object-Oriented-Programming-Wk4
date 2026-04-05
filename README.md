# Object-Oriented-Programming-Wk4

Title: Online Food Ordering System

Description:
This system allows customers to browse a menu, place food orders, and track order status. It helps restaurants manage incoming orders while keeping track of total sales and order counts. The system is used by both customers and restaurant staff to streamline the ordering process.

Class: MenuItem
---------------------------------
Attributes:
- itemId : String
- name : String
- price : Number
- totalItems : Number [static]

Methods:
+ getDetails() : void
+ updatePrice(newPrice : Number) : void
+ getTotalItems() : Number [static]


Class: Order
---------------------------------
Attributes:
- orderId : String
- items : Array
- totalAmount : Number
- totalOrders : Number [static]

Methods:
+ addItem(item : MenuItem) : void
+ calculateTotal() : Number
+ getTotalOrders() : Number [static]

