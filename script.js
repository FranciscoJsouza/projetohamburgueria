// ===== VARIÁVEIS =====
let cart = [];
let total = 0;

// ===== FORMATAR PREÇO (BRASIL) =====
function formatPrice(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// ===== ADICIONAR AO CARRINHO =====
function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

// ===== REMOVER ITEM =====
function removeFromCart(index) {
    if (cart[index]) {
        total -= cart[index].price;
        if (total < 0) total = 0; // evita total negativo
        cart.splice(index, 1);
        updateCart();
    }
}

// ===== ATUALIZAR CARRINHO =====
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.classList.add("cart-item");

        li.innerHTML = `
            <span>${item.name} - ${formatPrice(item.price)}</span>
            <button class="remove-btn" onclick="removeFromCart(${index})">❌</button>
        `;

        cartItems.appendChild(li);
    });

    // Atualiza o total formatado
    totalEl.textContent = formatPrice(total);
}

// ===== FINALIZAR NO WHATSAPP =====
function checkout() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let message = "Olá! Gostaria de fazer o pedido:%0A%0A";

    cart.forEach(item => {
        message += `- ${item.name} (${formatPrice(item.price)})%0A`;
    });

    message += `%0A*Total: ${formatPrice(total)}*`;

    // Abre o WhatsApp em nova aba
    window.open(
        `https://wa.me/5511999999999?text=${message}`,
        "_blank"
    );
}

// ===== MENU RESPONSIVO =====
function toggleMenu() {
    const nav = document.querySelector("header nav");
    nav.classList.toggle("active");
}
