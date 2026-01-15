# Quick Start Guide - E-commerce Product Page

## 🚀 Get Started in 60 Seconds

### Step 1: Open the Page
Simply open `index.html` in your web browser. No server or installation needed!

### Step 2: Test the Features
1. **Browse Product**: Scroll through product details
2. **View Images**: Click thumbnails to view different images
3. **Select Color**: Choose a color option
4. **Adjust Quantity**: Use +/- buttons to select quantity
5. **Add to Cart**: Click "Add to Cart" button
6. **View Cart**: Click the cart icon to see items

### Step 3: Test Cart Functions
- **Change Quantity**: Use +/- buttons in cart
- **Remove Item**: Click trash icon
- **Close Cart**: Click X or outside the cart

## 📝 Key Features

| Feature | How to Use |
|---------|-----------|
| Add to Cart | Select color → Choose quantity → Click "Add to Cart" |
| View Cart | Click shopping cart icon in header |
| Remove Item | Open cart → Click trash icon on item |
| Change Color | Click color swatches before adding |
| Wishlist | Click heart icon to save item |
| View Details | Scroll down to read tabs (Description, Specs, etc) |
| Close Cart | Click X button or press Escape key |

## 💡 Helpful Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `C` | Toggle cart open/closed |
| `Esc` | Close cart |

## 🔧 Browser Console Commands

Open DevTools (Press `F12` or `Ctrl+Shift+I`) and try these commands:

```javascript
// View current cart contents
logCart()

// Clear entire cart
clearCart()

// Download cart as JSON file
exportCartAsJSON()
```

## 🎨 Customization Quick Tips

### Change Product Name
1. Open `index.html` in text editor
2. Find line: `<h1 class="product-title">Premium Wireless Headphones Pro</h1>`
3. Replace with your product name

### Change Price
1. Find line: `<span class="current-price">$299.99</span>`
2. Replace with your price
3. Also update original price: `<span class="original-price">$374.99</span>`

### Change Colors
1. Edit color options (around line 168)
2. Modify color values and labels:
```html
<label class="color-option">
    <input type="radio" name="color" value="black" checked>
    <span class="color-swatch" style="background-color: #000;"></span>
    <span>Black</span>
</label>
```

### Change Theme Color
1. Open `styles.css`
2. Find `:root` section (first 20 lines)
3. Change `--primary-color: #2563eb;` to your color

## 📦 Data Persistence

Your cart is automatically saved to your browser! 

- **Automatic Save**: Every time you add/remove items
- **Persistent**: Cart survives page refresh
- **Local Only**: Data stored on your device only

To clear your cart:
- In console: `clearCart()`
- Or manually clear browser data

## 🎯 Testing Checklist

- [ ] Page loads without errors
- [ ] Images display correctly
- [ ] Color selection works
- [ ] Quantity selector works
- [ ] Can add items to cart
- [ ] Cart shows correct count
- [ ] Can view cart sidebar
- [ ] Can remove items
- [ ] Can change quantity in cart
- [ ] Cart total updates correctly
- [ ] Page is responsive on mobile
- [ ] All tabs work (Description, Specs, Reviews, Shipping)
- [ ] Notifications appear on actions

## 🔴 Troubleshooting

### Cart not saving?
- Check if localStorage is enabled
- Not in private/incognito mode?
- Check console for errors (F12)

### Images not showing?
- Using placeholder service - replace with real images
- Check image paths are correct
- Network tab in DevTools to verify image URLs

### Styling looks wrong?
- Hard refresh: Ctrl+Shift+R
- Clear browser cache
- Try different browser

### Can't add to cart?
- Check JavaScript is enabled
- Look for errors in console (F12)
- Try reloading the page

## 📱 Mobile Testing

To test on mobile:
1. Open DevTools (F12)
2. Click "Toggle device toolbar" (Ctrl+Shift+M)
3. Select device type
4. Test all features

## 🚢 Deploy Your E-commerce Page

### Option 1: GitHub Pages (Free)
1. Create GitHub repo
2. Push files
3. Enable GitHub Pages in settings
4. Access at: `username.github.io/repo-name`

### Option 2: Netlify (Free)
1. Sign up at netlify.com
2. Drag & drop folder
3. Get automatic domain

### Option 3: Vercel (Free)
1. Sign up at vercel.com
2. Import GitHub repo
3. Deploy automatically

## 🔗 Next Steps

1. **Replace Images**: Add real product images
2. **Update Product Info**: Change all demo content
3. **Add More Products**: Duplicate code for more items
4. **Connect Backend**: Integrate with real database
5. **Add Checkout**: Implement payment gateway

## 📚 File Guide

| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `styles.css` | Styling and responsive design |
| `script.js` | All interactive features |
| `README.md` | Full documentation |

## 🎓 Learning Resources

- **HTML**: [MDN HTML Docs](https://developer.mozilla.org/en-US/docs/Web/HTML)
- **CSS**: [MDN CSS Docs](https://developer.mozilla.org/en-US/docs/Web/CSS)
- **JavaScript**: [MDN JS Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- **localStorage**: [MDN Web Storage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## 💬 Need Help?

Check the full `README.md` for detailed documentation about:
- Feature explanations
- JavaScript API
- Customization guide
- Browser compatibility
- Performance tips

---

**You're all set! Happy selling! 🎉**

Start with testing, then customize for your products!
