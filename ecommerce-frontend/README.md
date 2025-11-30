#  E-Commerce Backend (Node.js + Express + Sequelize + JWT)

This is a fully functional **E-Commerce Backend API**, built using  
**Node.js, Express, MySQL, Sequelize ORM, JWT Authentication**, and  
complete support for **Products, Categories, Users, Cart & Orders**.

This backend is designed following the **MVC architecture**,  
providing clean separation of concerns and industry-standard structure.

---

##  Features

###  **Authentication**
- User Registration & Login  
- Password hashing using **bcrypt**  
- JWT-based Authentication  
- Role-based access (User/Admin)

###  **Products**
- Add Products (Admin)
- Get All Products (Public)
- Product Details
- Category-wise filtering

###  **Cart Management**
- Add item to cart  
- Update quantity  
- Remove item  
- View cart items  
- Auto-calculate totals  

###  **Orders**
- Place order  
- View order history  
- Order items saved with price-at-purchase  
- Stock auto-reduction on order placing  

---

##  Tech Stack

| Layer | Technology |
|------|------------|
| Backend Runtime | Node.js |
| Framework | Express.js |
| Database | MySQL |
| ORM | Sequelize |
| Auth | JWT + bcrypt |
| UUID | For product, cart & order IDs |

---

##  Project Structure (MVC)

src/
│── config/
│ └── database.js
│── controllers/
│ ├── auth.controller.js
│ ├── category.controller.js
│ ├── product.controller.js
│ ├── cart.controller.js
│ └── order.controller.js
│── middlewares/
│ └── auth.middleware.js
│── models/
│ ├── user.model.js
│ ├── category.model.js
│ ├── product.model.js
│ ├── cart.model.js
│ ├── cartItem.model.js
│ ├── order.model.js
│ └── orderItem.model.js
│── routes/
│ ├── auth.routes.js
│ ├── category.routes.js
│ ├── product.routes.js
│ ├── cart.routes.js
│ └── order.routes.js
└── server.js




---

##  Setup Instructions

### 1️ Clone the Repository
```sh
git clone https://github.com/YOUR_USERNAME/ecommerce-api.git
cd ecommerce-api

### 2 Install Dependencies
npm install

### 3️ Configure Environment Variables

Create a .env file:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=ecommerce
JWT_SECRET=your_jwt_secret

### 4 Start the Server
npm run dev


##API Documentation 
AUTH
Method	Endpoint	Description
POST	/api/auth/register	Register
POST	/api/auth/login	Login

PRODUCTS
Method	Endpoint	Description
GET	/api/products	Get all products
GET	/api/products/:id	Get single product
POST	/api/products	Add product (Admin)

CART
Method	Endpoint	Description
POST	/api/cart/add	Add item
PUT	/api/cart/update	Update quantity
DELETE	/api/cart/remove/:cartItemId	Remove item
GET	/api/cart/my-cart	View cart

| Method | Endpoint                  | Description       |
| ------ | ------------------------- | ----------------- |
| POST   | `/api/orders/place-order` | Place order       |
| GET    | `/api/orders/my-orders`   | View user orders  |
| GET    | `/api/orders/:orderId`    | View single order |

### Postman Collection

A full Postman collection is included:

ecommerce.postman_collection.json

Import it into Postman to test all APIs.


## Future Enhancements

Product Reviews & Ratings

Payment Gateway Integration

Multi-vendor Marketplace

Invoice PDF generation

Search + Filters + Sorting



### Author

Poojs M
E-Commerce Backend — Final Major Project
Node.js | MySQL | React Frontend