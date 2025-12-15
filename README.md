# Altitudes E-commerce Website

A modern, fully-functional e-commerce website for fashion products with dynamic cart management and product popups.

## 🎯 Features

### ✨ Product Popup System
- **Click any product** to view detailed information in a beautiful popup modal
- Product details include:
  - Product image
  - Product name
  - Description
  - Price in Bangladeshi Taka (৳)
  - "Add to Cart" button

### 🛒 Dynamic Shopping Cart
- **Add products** from any page (Home or Products)
- **Persistent cart** using localStorage - items remain even after page refresh
- **Cart badge** showing total item count on all pages
- **Full cart management** on cart page:
  - View all cart items
  - Update quantities
  - Remove items
  - Automatic price calculation (Subtotal + 5% Tax)
  - Empty cart message when no items

### 🔔 Notification System
- Beautiful slide-in notifications when:
  - Adding items to cart
  - Removing items from cart
  - Clearing cart

### 📱 Multi-Page Support
- **Home.html** - Landing page with featured and latest products
- **product.html** - All products page
- **cart.html** - Shopping cart with dynamic item management
- **about.html** - Team information
- **account.html** - Login/Registration forms

## 🚀 How to Use

### For Users:

1. **Browse Products**
   - Navigate to Home or Products page
   - Click on any product to view details

2. **Add to Cart**
   - Click on a product to open the popup
   - Click "Add to Cart" button
   - See confirmation notification
   - Cart badge updates automatically

3. **Manage Cart**
   - Click the cart icon to view your cart
   - Change quantities using the number input
   - Click "Remove" to delete items
   - View automatic total calculation

### For Developers:

#### File Structure:
```
Altitudes-E-commerce-Website-main/
├── Home.html              # Landing page
├── product.html           # Products listing page
├── cart.html              # Shopping cart page
├── about.html             # About/Team page
├── account.html           # Login/Register page
├── products.js            # Product popup & cart functionality
├── cart.js                # Cart page management
├── home_style.css         # Home page styles
├── pruduct_style.css      # Products page styles
├── cart_style.css         # Cart page styles
├── about_style.css        # About page styles
├── account_style.css      # Account page styles
├── products/              # Product images
├── logos/                 # Brand and icon images
└── images/                # Team member photos
```

#### JavaScript Files:

**products.js** - Handles:
- Product click events
- Popup display and management
- Add to cart functionality
- Cart count badge
- Notification system
- Works on: Home.html, product.html, about.html, account.html

**cart.js** - Handles:
- Loading cart from localStorage
- Rendering cart items dynamically
- Quantity updates
- Item removal
- Total calculation (Subtotal + Tax)
- Empty cart state
- Works on: cart.html

#### localStorage Structure:
```javascript
// Cart items are stored as:
[
  {
    name: "Product Name",
    price: "9599",
    img: "products/image.webp",
    description: "Product description",
    quantity: 2
  },
  // ... more items
]
```

## 🎨 Design Features

- **Color Scheme**: Purple/Blue gradient with red accents
- **Typography**: Ubuntu font family
- **Animations**: 
  - Hover effects on products
  - Smooth popup transitions
  - Slide-in notifications
  - Transform effects
- **Icons**: Font Awesome 6.7.1
- **Responsive**: Cart badge, notifications, and popups

## 📝 Technical Details

### Technologies Used:
- **HTML5** - Structure
- **CSS3** - Styling and animations
- **Vanilla JavaScript** - Functionality (no frameworks)
- **localStorage** - Client-side data persistence
- **Font Awesome** - Icons
- **Google Fonts** - Ubuntu typography
- **AOS Library** - Scroll animations (about page)

### Browser Compatibility:
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with localStorage support

## 🔧 Setup Instructions

1. **Download/Clone** the project
2. **Open** `Home.html` in a web browser
3. **No server required** - runs entirely in the browser
4. **Start shopping!**

## 💡 Key Features Explained

### Product Popup System
The popup system automatically detects all products with the `.col-3` class and makes them clickable. When clicked:
1. Extracts product data (image, name, price)
2. Displays in a centered modal popup
3. Provides "Add to Cart" functionality
4. Can be closed by clicking X or outside the popup

### Cart Management
The cart system uses localStorage to persist data:
- **Add**: New items are added, existing items increase quantity
- **Update**: Quantity changes recalculate subtotals
- **Remove**: Items can be deleted individually
- **Calculate**: Automatic subtotal, tax (5%), and total calculation
- **Sync**: Cart count badge updates across all pages

### Notification System
Beautiful gradient notifications appear when:
- Adding items to cart
- Removing items from cart
- Automatically disappear after 3 seconds
- Slide-in/out animations

## 🐛 Known Issues & Future Enhancements

### Current Limitations:
- No backend integration (client-side only)
- No user authentication
- No payment processing
- No product search/filter
- Limited mobile responsiveness

### Planned Features:
- [ ] Backend API integration
- [ ] User authentication system
- [ ] Payment gateway
- [ ] Product search and filtering
- [ ] Wishlist functionality
- [ ] Order history
- [ ] Mobile responsive design
- [ ] Product reviews and ratings

## 👥 Team

- **Md. Muhammad Shahnur Hussain** - Home Page Designer
- **Md. Abdullah Al Masud** - Product Page Designer
- **Alif Nur** - Product Page Designer
- **Abul Hasnat** - Product Page Designer
- **Amanujjaman Shishir** - Product Page Designer

## 📄 License

Copyright 2024 - Altitude | E-commerce

---

**Enjoy shopping at Altitudes! 🛍️**
