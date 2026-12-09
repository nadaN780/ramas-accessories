# Rama's Accessories – Online Jewelry Store

**Student name:** ____________________
**Student ID:** ____________________

**Live website:** https://ramas-accessories.vercel.app

This is a front-end student project for the "Online Shopping Website" assignment.
It is a small online store called **Rama's Accessories** that sells necklaces,
earrings, bracelets and rings. Prices are in Egyptian Pounds (EGP).

The website is built with **HTML, CSS and plain JavaScript only**. There is no
backend, no database and no real payment. Everything runs in the browser.

## Pages

| Page | File | What it does |
|------|------|--------------|
| Home | `index.html` | Hero section with a large jewelry photo, short introduction, featured products |
| Products | `products.html` | Eight accessories with picture, name, price and an "Add to Cart" button |
| Shopping Cart | `cart.html` | Chosen products, + / - quantity buttons, Remove buttons and the total price |
| Checkout | `checkout.html` | Form for name, email, phone and address. Checks the fields and shows an order confirmation |
| Contact Us | `contact.html` | Store details, a link to Instagram and a simple contact form |

## Folder structure

```
ramas-accessories/
├── index.html
├── products.html
├── cart.html
├── checkout.html
├── contact.html
├── css/
│   └── style.css      (all the styling; colors are variables at the top, mobile styles at the bottom)
├── js/
│   └── script.js      (cart, checkout and contact form code)
├── images/            (hero photo and product photos)
└── README.md
```

## Design

- Style: "modern royal elegance": warm ivory backgrounds, champagne gold details and dark espresso text.
- Fonts (from Google Fonts): **Cormorant Garamond** for headings and **Manrope** for text, buttons and prices.
- The hero photo slowly appears when the page opens, then floats up and down very gently.
  These animations are plain CSS (`@keyframes`) and turn off for people who prefer less motion.
- The layout uses CSS Grid and Flexbox with media queries, so it works on phones, tablets and computers.
  On phones the cart table turns into simple cards.

## How the JavaScript works

- The list of products (id, name, price, image) is at the top of `js/script.js`.
- **Add to Cart** saves the product id and quantity in **localStorage** (key `cart`),
  so the cart stays the same when you change pages or refresh the browser.
- The cart page reads the cart from localStorage and builds the table. **+** and **-**
  change the quantity, **Remove** deletes the product, and the total is calculated again each time.
- The checkout page checks that every field is filled in, that the email has an "@" and a ".",
  and that the phone number is made of numbers. If everything is correct it shows a
  "Thank you" message and empties the cart. No real order or payment is made.

## How to run it on your computer

1. Download and unzip the project folder.
2. Double-click `index.html`. The website opens in your browser. Nothing to install.

(Optional) In VS Code you can right-click `index.html` and choose "Open with Live Server".

## How to upload it to GitHub

1. Sign in to [github.com](https://github.com) and click **New repository**.
2. Name it `ramas-accessories` and click **Create repository**.
3. Click **uploading an existing file** and drag in everything inside the project folder
   (`index.html` must be at the top level, not inside another folder).
4. Click **Commit changes**.

## How to put it online with Vercel

1. Sign in to [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New → Project**, choose the `ramas-accessories` repository and click **Import**.
3. Leave the settings as they are (Framework Preset: **Other**, no build command) and click **Deploy**.
4. Vercel gives you a link like `https://ramas-accessories.vercel.app`.

## Image credits

- Hero photo: provided for the project.
- Product photos: free photos from [Unsplash](https://unsplash.com) (Unsplash License).
  The product names and prices are samples made up for this student project.
