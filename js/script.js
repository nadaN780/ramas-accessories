// ===== Rama's Accessories - main JavaScript file =====

// List of all products in the store
// Prices are in Egyptian Pounds (EGP)
var products = [
  { id: 1, name: "Oval Pendant Necklace", price: 650, image: "images/oval-necklace.jpg" },
  { id: 2, name: "Mini Gold Hoops", price: 320, image: "images/mini-hoops.jpg" },
  { id: 3, name: "Gold Beaded Bracelet", price: 420, image: "images/beaded-bracelet.jpg" },
  { id: 4, name: "Solitaire Gold Ring", price: 540, image: "images/solitaire-ring.jpg" },
  { id: 5, name: "Gold Bangle Set", price: 750, image: "images/bangles.jpg" },
  { id: 6, name: "Red Jhumka Earrings", price: 290, image: "images/red-jhumka.jpg" },
  { id: 7, name: "Dainty Rings Set", price: 480, image: "images/rings-set.jpg" },
  { id: 8, name: "Rose Gold Flower Earrings", price: 250, image: "images/flower-earrings.jpg" }
];

// Show a price like "EGP 650"
function formatPrice(amount) {
  return "EGP " + amount;
}

// ----- Cart helpers (localStorage) -----

// Get the cart from localStorage (or an empty list if there is none)
function getCart() {
  var savedCart = localStorage.getItem("cart");
  if (savedCart == null) {
    return [];
  }
  return JSON.parse(savedCart);
}

// Save the cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Find a product by its id
function findProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      return products[i];
    }
  }
  return null;
}

// ----- Add to cart (products page and home page) -----
function addToCart(id) {
  var cart = getCart();
  var found = false;

  // If the product is already in the cart, add 1 to its quantity
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].quantity = cart[i].quantity + 1;
      found = true;
    }
  }

  // Otherwise add it as a new item
  if (found == false) {
    cart.push({ id: id, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();

  var product = findProduct(id);
  var message = document.getElementById("message");
  if (message) {
    message.textContent = product.name + " was added to your cart!";
  }
}

// ----- Show the number of items in the nav bar -----
function updateCartCount() {
  var cart = getCart();
  var count = 0;
  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].quantity;
  }
  var countSpan = document.getElementById("cart-count");
  if (countSpan) {
    countSpan.textContent = count;
  }
}

// ----- Cart page -----
function showCart() {
  var cartBody = document.getElementById("cart-items");
  if (!cartBody) {
    return; // we are not on the cart page
  }

  var cart = getCart();
  var total = 0;
  cartBody.innerHTML = "";

  if (cart.length == 0) {
    cartBody.innerHTML = "<tr><td colspan='6'>Your cart is empty.</td></tr>";
    document.getElementById("cart-total").textContent = formatPrice(0);
    document.getElementById("checkout-btn").style.display = "none";
    return;
  }

  for (var i = 0; i < cart.length; i++) {
    var product = findProduct(cart[i].id);
    var subtotal = product.price * cart[i].quantity;
    total = total + subtotal;

    var row = "<tr>" +
      "<td data-label='Product'><img src='" + product.image + "' alt='" + product.name + "'></td>" +
      "<td data-label='Name'>" + product.name + "</td>" +
      "<td data-label='Price'>" + formatPrice(product.price) + "</td>" +
      "<td data-label='Quantity'>" +
        "<button class='btn btn-small' onclick='changeQuantity(" + product.id + ", -1)'>-</button> " +
        cart[i].quantity +
        " <button class='btn btn-small' onclick='changeQuantity(" + product.id + ", 1)'>+</button>" +
      "</td>" +
      "<td data-label='Subtotal'>" + formatPrice(subtotal) + "</td>" +
      "<td data-label=''><button class='btn btn-small btn-remove' onclick='removeFromCart(" + product.id + ")'>Remove</button></td>" +
      "</tr>";

    cartBody.innerHTML = cartBody.innerHTML + row;
  }

  document.getElementById("cart-total").textContent = formatPrice(total);
  document.getElementById("checkout-btn").style.display = "inline-block";
}

// Increase (+1) or decrease (-1) the quantity of a product
function changeQuantity(id, change) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].quantity = cart[i].quantity + change;
      // If the quantity becomes 0, remove the item
      if (cart[i].quantity <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart(cart);
  showCart();
  updateCartCount();
}

// Remove a product from the cart completely
function removeFromCart(id) {
  var cart = getCart();
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id != id) {
      newCart.push(cart[i]);
    }
  }
  saveCart(newCart);
  showCart();
  updateCartCount();
}

// ----- Checkout page -----
function placeOrder(event) {
  event.preventDefault(); // stop the page from reloading

  var name = document.getElementById("fullname").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var address = document.getElementById("address").value.trim();
  var errorBox = document.getElementById("checkout-error");
  var errors = "";

  // Check every field
  if (name == "") {
    errors = errors + "Please enter your full name.<br>";
  }
  if (email == "" || email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    errors = errors + "Please enter a valid email address.<br>";
  }
  if (phone == "" || isNaN(phone.replace("+", "").split(" ").join("")) || phone.length < 7) {
    errors = errors + "Please enter a valid phone number.<br>";
  }
  if (address == "") {
    errors = errors + "Please enter your delivery address.<br>";
  }
  if (getCart().length == 0) {
    errors = errors + "Your cart is empty. Please add a product first.<br>";
  }

  if (errors != "") {
    errorBox.innerHTML = errors;
    return;
  }

  // Everything is OK: show the confirmation
  errorBox.innerHTML = "";
  var total = 0;
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    total = total + findProduct(cart[i].id).price * cart[i].quantity;
  }

  document.getElementById("confirm-name").textContent = name;
  document.getElementById("confirm-total").textContent = formatPrice(total);
  document.getElementById("confirm-address").textContent = address;

  document.getElementById("checkout-form").style.display = "none";
  document.getElementById("confirmation").style.display = "block";

  // Empty the cart after the order
  saveCart([]);
  updateCartCount();
}

// Show the order total on the checkout page
function showCheckoutTotal() {
  var totalSpan = document.getElementById("checkout-total");
  if (!totalSpan) {
    return;
  }
  var cart = getCart();
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total = total + findProduct(cart[i].id).price * cart[i].quantity;
  }
  totalSpan.textContent = formatPrice(total);
}

// ----- Contact page -----
function sendMessage(event) {
  event.preventDefault();

  var name = document.getElementById("contact-name").value.trim();
  var email = document.getElementById("contact-email").value.trim();
  var text = document.getElementById("contact-message").value.trim();
  var result = document.getElementById("contact-result");

  if (name == "" || email == "" || text == "") {
    result.style.color = "#c0392b";
    result.textContent = "Please fill in all the fields.";
    return;
  }

  result.style.color = "green";
  result.textContent = "Thank you " + name + "! Your message was sent.";
  document.getElementById("contact-form").reset();
}

// ----- Run when every page loads -----
updateCartCount();
showCart();
showCheckoutTotal();
