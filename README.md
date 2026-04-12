# Object-Oriented-Programming-Wk4

Title: Online Food Ordering System

Description:
This system allows customers to browse a menu, place food orders, and track order status. It helps restaurants manage incoming orders while keeping track of total sales and order counts. The system is used by both customers and restaurant staff to streamline the ordering process.

Class: MenuItem
---------------------------------
- #itemId : String
- #name : String
- #price : Number
- totalItems : Number [static]

Methods:
+ get itemId() : String
+ get name() : String
+ get price() : Number
+ set price(newPrice : Number) : void
+ getDetails() : void
+ getTotalItems() : Number [static]


Class: Order
---------------------------------
- #orderId : String
- #items : Array
- #totalAmount : Number
- totalOrders : Number [static]

Methods:
+ get orderId() : String
+ addItem(item : MenuItem) : void
+ calculateTotal() : Number
+ getSummary() : String
+ getTotalOrders() : Number [static]


Class: OnlineOrder (inherits Order)
---------------------------------
- #deliveryAddress : String

Methods:
+ get deliveryAddress() : String
+ getSummary() : String   [overrides]
