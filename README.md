# E-commerce Product Page

A fully functional, modern e-commerce product page with shopping cart, image gallery, and product details.

## Features

### 🛍️ Product Showcase
- High-quality product image gallery with thumbnails
- Multiple product views
- Sale badge and discount display
- Real-time price calculation

### 🛒 Shopping Cart
- Add to cart with color and quantity selection
- Floating cart sidebar with smooth animations
- Cart persistence using localStorage
- Real-time cart count updates
- Increment/decrement quantity in cart
- Remove items from cart
- Automatic total calculation

### 📸 Image Gallery
- Thumbnail navigation
- Click to view full-size images
- Mobile-friendly gallery controls
- Smooth image transitions

### 📊 Product Information
- Product title and rating system
- Customer reviews section
- Detailed specifications table
- Shipping information
- Return policy details

### 🎨 User Interface
- Clean, modern design
- Responsive layout (mobile, tablet, desktop)
- Color selection options
- Quantity selector with validation
- Wishlist functionality
- Toast notifications
- Smooth animations and transitions

### 💾 Data Persistence
- Shopping cart saved to localStorage
- Cart data persists across sessions
- Cart recovery on page reload

## Project Structure

```
ecommerce/
├── index.html          # Main product page
├── styles.css          # Complete styling (1000+ lines)
├── script.js           # Full JavaScript functionality (400+ lines)
├── README.md           # This file
└── assets/
    └── images/         # Product images folder
```

## Getting Started

### Quick Start
1. Open `index.html` in your browser
2. Browse the product details
3. Select color and quantity
4. Click "Add to Cart"
5. Open cart sidebar to review items
6. Proceed to checkout

### No Installation Required
- Fully static HTML, CSS, and JavaScript
- Uses placeholder.com for demo images
- Ready to use immediately

## Features Explained

### Product Details
- **Title & Rating**: Product name with 5-star rating and review count
- **Pricing**: Current price, original price, and discount percentage
- **Features List**: Key product features with checkmarks
- **Stock Status**: Real-time inventory display
- **Color Selection**: Multiple color options with visual swatches

### Shopping Cart
- **Add to Cart**: Persistent cart using localStorage
- **Cart Count**: Badge showing total items in cart
- **Cart Sidebar**: Slide-out panel with cart items and totals
- **Quantity Control**: Easily adjust quantities in cart
- **Item Removal**: Remove items with one click

### Product Information Tabs
1. **Description**: Detailed product overview
2. **Specifications**: Technical specs in table format
3. **Reviews**: Customer reviews with ratings
4. **Shipping Info**: Delivery options and costs

### Additional Features
- **Wishlist Button**: Save favorites (visual toggle)
- **Notifications**: Toast messages for user actions
- **Responsive Design**: Works on all device sizes
- **Keyboard Shortcuts**: 
  - Press 'C' to toggle cart
  - Press 'Esc' to close cart

## Customization

### Change Product Information
Edit `index.html`:
- Line 128: Product title
- Line 135: Rating and review count
- Line 151: Current price
- Line 152: Original price
- Product features in the features-list

### Modify Colors
Edit `styles.css` `:root` variables:
```css
:root {
    --primary-color: #2563eb;        /* Main brand color */
    --secondary-color: #f59e0b;      /* Accent color */
    --success-color: #10b981;        /* Success messages */
    /* ... more colors ... */
}
```

### Update Product Images
1. Replace placeholder images:
   - Main image path (index.html, line 75)
   - Thumbnail images (index.html, lines 93-96)

2. Use real images:
   ```html
   <img src="path/to/your/image.jpg" alt="Product">
   ```

### Customize Placeholder Services
The product currently uses `via.placeholder.com` for demo images. 

Replace with:
- Real product images
- Screenshot URLs
- CDN hosted images

## JavaScript API

### Available Functions
```javascript
// Cart Management
logCart()                    // Log cart contents to console
clearCart()                  // Clear entire cart
exportCartAsJSON()           // Download cart as JSON

// Cart Operations
addToCart(productId, color, quantity)
removeFromCart(index)
incrementQuantity(index)
decrementQuantity(index)

// Display Control
openCart()                   // Open cart sidebar
closeCart()                  // Close cart sidebar
showNotification(message)    // Show toast notification

// Utility
formatPrice(price)           // Format currency
isInCart(productId, color)   // Check if item in cart
updateCartDisplay()          // Refresh cart UI
updateCartCount()            // Update cart badge
```

### Console Commands
Open browser DevTools (F12) and use:
```javascript
// View cart
logCart()

// Clear cart
clearCart()

// Export data
exportCartAsJSON()
```

## Responsive Breakpoints

| Device | Width | Changes |
|--------|-------|---------|
| Desktop | 1200px+ | Full layout |
| Tablet | 768-1199px | 2-column to 1-column |
| Mobile | 480-767px | Single column |
| Small Mobile | <480px | Simplified UI |

## Browser Compatibility

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Minimal dependencies (Font Awesome icons via CDN)
- Efficient DOM manipulation
- CSS animations for smooth performance
- localStorage for fast data retrieval
- Optimized image loading

## Data Storage

Cart data is stored in browser's localStorage:
```json
[
  {
    "id": 1,
    "name": "Premium Wireless Headphones Pro",
    "price": 299.99,
    "originalPrice": 374.99,
    "image": "...",
    "color": "black",
    "quantity": 2
  }
]
```

### Clear localStorage
```javascript
localStorage.clear()
```

## Next Steps for Enhancement

1. **Backend Integration**: Connect to real product database
2. **Payment Gateway**: Integrate Stripe or PayPal
3. **User Accounts**: Add login and order history
4. **Inventory Management**: Real-time stock updates
5. **Product Variants**: Add size, material, etc.
6. **Reviews & Ratings**: Allow customers to post reviews
7. **Search & Filter**: Add product discovery
8. **Analytics**: Track user behavior

## File Sizes

| File | Lines | Size |
|------|-------|------|
| index.html | 400+ | ~20KB |
| styles.css | 1000+ | ~40KB |
| script.js | 400+ | ~18KB |

## License

Free to use and modify for personal or commercial projects.

## Support

The code is well-organized and commented. Main sections:
- **HTML**: Semantic structure with clear comments
- **CSS**: Organized by component with responsive breakpoints
- **JavaScript**: Modular functions with descriptive names

---

**Happy shopping! 🛍️**

## Quick Tips

1. **Mobile Testing**: Use browser DevTools to test responsive design
2. **Cart Persistence**: Refresh the page - your cart is saved!
3. **Color Selection**: Click colors to change the product variant
4. **Image Gallery**: Click thumbnails or use arrow buttons
5. **Notifications**: Add your own custom notifications
6. **Keyboard Shortcuts**: Press 'C' to toggle cart, 'Esc' to close

## Troubleshooting

**Q: Images not showing?**
A: The site uses placeholder.com for demo. Replace with real images.

**Q: Cart not saving?**
A: Check browser's localStorage is enabled (not in private mode).

**Q: Can't add items to cart?**
A: Ensure JavaScript is enabled. Check console (F12) for errors.

**Q: Styling looks different?**
A: Clear browser cache (Ctrl+Shift+Delete) and refresh.

---

Created: January 15, 2026
Version: 1.0
