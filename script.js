const products = [
  // Men's Products
  { title: "Men's T-Shirt", price: 19.99, image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg", category: "men" },
  { title: "Men's Formal Shirt", price: 45.99, image: "https://images.unsplash.com/photo-1596215578519-c21cc028cb30?w=300", category: "men" },
  { title: "Men's Jeans", price: 59.99, image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=300", category: "men" },
  { title: "Men's Casual Shoes", price: 89.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300", category: "men" },

  // Women's Products
  { title: "Women's Handbags", price: 30.99, image: "https://img.kwcdn.com/product/open/2022-11-19/1668850905851-c7f1dae62c3343d2ba76abba762f6309-goods.jpeg", category: "women" },
  { title: "Women's Dress", price: 54.99, image: "https://images.unsplash.com/photo-1595777712802-0e6b75bb3fe0?w=300", category: "women" },
  { title: "Women's Handbag", price: 79.99, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300", category: "women" },
  { title: "Women's Heels", price: 65.99, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300", category: "women" },
  { title: "Artificial Nails", price: 50, image: "https://www.dhresource.com/0x0/f2/albu/g13/M00/27/81/rBVakl9LfCmAVOgGAANEw28Lo7s643.jpg/20pcs-set-acrylic-candy-color-finish-nail.jpg", category: "women" },
  { title: "Make-up Kit", price: 200, image: "https://i.pinimg.com/736x/9d/a4/ff/9da4ff9d31bd1bbee875f8bc7d03b111.jpg", category: "women" },

  // Kids' Products
  { title: "Baby Girl Pink Frock", price: 30.0, image: "https://cpimg.tistatic.com/08444181/b/4/Girls-Light-Pink-Frock.jpg", category: "kids" },
  { title: "Teddy Bears Set", price: 50, image: "https://img.freepik.com/premium-photo/two-cute-teddy-bears-white-background-pink-blue-toy-bears_662113-485.jpg", category: "kids" },
  { title: "Cute Hair Band", price: 25.99, image: "https://down-ph.img.susercontent.com/file/sg-11134201-7qvfy-ljtcpl2shn6fae", category: "kids" },
  { title: "Kids' Sneakers", price: 45.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300", category: "kids" },
  { title: "Cartoon Backpack", price: 35.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300", category: "kids" },

  // Electronics
  { title: "Smart Watch", price: 99.99, image: "https://cdn.mos.cms.futurecdn.net/DxpaKaHPBL5yF8vBjh2MjX.jpg", category: "electronics" },
  { title: "Wireless Headphones", price: 149.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300", category: "electronics" },
  { title: "Phone Case", price: 19.99, image: "https://images.unsplash.com/photo-1622780212497-cf1a9135b987?w=300", category: "electronics" },
  { title: "USB-C Cable", price: 12.99, image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300", category: "electronics" },
  { title: "Power Bank", price: 39.99, image: "https://images.unsplash.com/photo-1609042231561-2e5a0aca1fbe?w=300", category: "electronics" },
];

function getCategory() {
  const href = window.location.href;
  // Check for women BEFORE men (because "women" contains "men")
  if (href.includes("women.html")) return "women";
  if (href.includes("men.html")) return "men";
  if (href.includes("kids.html")) return "kids";
  if (href.includes("electronics.html")) return "electronics";
  return "all";
}

function getCategoryTitle() {
  const category = getCategory();
  const titles = {
    men: "Men's Collection",
    women: "Women's Collection",
    kids: "Kids' Collection",
    electronics: "Electronics",
    all: "All Products"
  };
  return titles[category];
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const search = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const category = getCategory();
  
  let filtered = products.filter(p => p.title.toLowerCase().includes(search));
  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No products found</p>';
    return;
  }

  filtered.forEach((p, index) => {
    const div = document.createElement("div");
    div.className = "product-card";
    
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.title;
    
    const h3 = document.createElement("h3");
    h3.textContent = p.title;
    
    const price = document.createElement("p");
    price.textContent = `$${p.price}`;
    
    const btn = document.createElement("button");
    btn.textContent = "Add to Cart";
    btn.onclick = function() {
      addToCart(p);
      btn.textContent = "Added! ✓";
      btn.style.background = "linear-gradient(135deg, #27ae60 0%, #229954 100%)";
      setTimeout(() => {
        btn.textContent = "Add to Cart";
        btn.style.background = "";
      }, 2000);
    };
    
    div.appendChild(img);
    div.appendChild(h3);
    div.appendChild(price);
    div.appendChild(btn);
    grid.appendChild(div);
  });
}

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingItem = cart.find(item => item.title === product.title);
  
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }
  
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const countEls = document.querySelectorAll("#cartCount");
  countEls.forEach(el => {
    el.textContent = count;
  });
}

window.onload = () => {
  renderProducts();
  updateCartCount();
  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.addEventListener("input", renderProducts);
};