const menuItems = [
    { id: 1, name: "Vanilla Caramel", price: 4.49, category: "Cup", tag: "Best Seller", img: "https://images.unsplash.com/photo-1563805042-7684c8f9e1cb?auto=format&fit=crop&w=300&q=80" },
    { id: 2, name: "Chocolate Dream", price: 5.49, category: "Cone", tag: "", img: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&w=300&q=80" },
    { id: 3, name: "Strawberry Bliss", price: 4.99, category: "Cup", tag: "", img: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?auto=format&fit=crop&w=300&q=80" },
    { id: 4, name: "Mint Choco Chip", price: 5.99, category: "Cone", tag: "Best Seller", img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=300&q=80" }
];

let cart = [];

document.addEventListener("DOMContentLoaded", () => {
    renderMenu(menuItems);
});

function renderMenu(items) {
    const container = document.getElementById("menuContainer");
    if (!container) return; 
    
    container.innerHTML = items.map(item => `
        <div class="ice-cream-card">
            <img src="${item.img}" alt="${item.name}">
            <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:0;">
                <h3 style="margin:0;">${item.name}</h3>
                <span class="tag">${item.tag || item.category}</span>
            </div>
            <p>Sweet ${item.category.toLowerCase()} ice cream treat.</p>
            <div>
                <strong>$${item.price.toFixed(2)}</strong>
                <button class="glass-btn" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function filterCategory(category) {
    if (category === 'All') renderMenu(menuItems);
    else if (category === 'Best Seller') renderMenu(menuItems.filter(i => i.tag === 'Best Seller'));
    else renderMenu(menuItems.filter(i => i.category === category));
}

function filterMenu() {
    const term = document.getElementById("searchInput").value.toLowerCase();
    const filtered = menuItems.filter(i => i.name.toLowerCase().includes(term));
    renderMenu(filtered);
}

function addToCart(name, price) {
    const existing = cart.find(i => i.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
    
    const badge = document.getElementById("cart-badge");
    badge.style.transform = "scale(1.5)";
    setTimeout(() => badge.style.transform = "scale(1)", 200);
}

function removeFromCart(name) {
    cart = cart.filter(i => i.name !== name);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cart-badge").innerText = cart.reduce((sum, item) => sum + item.qty, 0);
    
    const cartItemsDiv = document.getElementById("cartItems");
    let total = 0;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItemsDiv.innerHTML = cart.map(item => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;
            return `
                <div class="cart-item">
                    <div>
                        <strong>${item.name}</strong><br>
                        <small style="color: #888;">$${item.price.toFixed(2)} x ${item.qty}</small>
                    </div>
                    <div>
                        <strong>$${itemTotal.toFixed(2)}</strong>
                        <button class="glass-btn" style="padding: 2px 8px; margin-left: 10px; background: #fce8ef; color: var(--theme-pink);" onclick="removeFromCart('${item.name}')">X</button>
                    </div>
                </div>
            `;
        }).join('');
    }
    document.getElementById("cartTotal").innerText = total.toFixed(2);
}

function clearCart() { cart = []; updateCartUI(); }

function updatePreview() {
    const flavor = document.getElementById("custFlavor").value;
    const container = document.getElementById("custContainer").value;
    const preview = document.getElementById("livePreview");
    
    let emoji = container === "Cone" ? "🍦" : "🍨";
    let color = flavor === "Vanilla" ? "#fffdd0" : flavor === "Chocolate" ? "#d2a679" : "#ffd1dc";
    
    preview.innerHTML = emoji;
    preview.style.backgroundColor = color;
}

function addCustomToCart() {
    const flavor = document.getElementById("custFlavor").value;
    const topping = document.getElementById("custTopping").value;
    const container = document.getElementById("custContainer").value;
    const name = `Custom ${flavor} ${container} w/ ${topping}`;
    addToCart(name, 6.00);
    closeModal('customizeModal');
}

function openModal(id) { document.getElementById(id).style.display = "flex"; }
function closeModal(id) { document.getElementById(id).style.display = "none"; }

function processCheckout() {
    if (cart.length === 0) return alert("Cart is empty!");
    if (confirm("Are you sure you want to place this order?")) {
        closeModal('cartModal');
        document.getElementById("receiptOrderNo").innerText = "ORD-" + Math.floor(Math.random() * 100000);
        document.getElementById("receiptDate").innerText = new Date().toLocaleString();
        document.getElementById("receiptItems").innerHTML = cart.map(i => `<p style="display:flex; justify-content:space-between; margin: 5px 0;"><span>${i.qty}x ${i.name}</span> <span>$${(i.price * i.qty).toFixed(2)}</span></p>`).join('');
        document.getElementById("receiptTotal").innerText = document.getElementById("cartTotal").innerText;
        openModal('receiptModal');
        cart = []; updateCartUI();
    }
}