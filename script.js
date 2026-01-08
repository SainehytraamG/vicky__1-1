document.addEventListener('DOMContentLoaded', () => {
    let cart = [];
    const cartItems = document.getElementById("cart-items");
    const totalAmount = document.getElementById("total");

    const buttons = document.querySelectorAll(".add-btn");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const name = button.getAttribute("data-name");
            const price = parseInt(button.getAttribute("data-price"));

            // Check if item already in cart
            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({name, price, quantity: 1});
            }

            updateCart();
        });
    });

    function updateCart() {
        cartItems.innerHTML = "";
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price * item.quantity;

            const li = document.createElement("li");
            li.innerHTML = `
                ${item.name} - ₹${item.price} x 
                <input type="number" min="1" value="${item.quantity}" data-index="${index}" class="qty-input">
                <button class="remove-btn" data-index="${index}">Remove</button>
            `;
            cartItems.appendChild(li);
        });

        totalAmount.textContent = total;

        // Quantity change
        const qtyInputs = document.querySelectorAll(".qty-input");
        qtyInputs.forEach(input => {
            input.addEventListener("change", (e) => {
                const idx = e.target.getAttribute("data-index");
                let val = parseInt(e.target.value);
                if (val < 1) val = 1;
                cart[idx].quantity = val;
                updateCart();
            });
        });

        // Remove button
        const removeBtns = document.querySelectorAll(".remove-btn");
        removeBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                const idx = e.target.getAttribute("data-index");
                cart.splice(idx, 1);
                updateCart();
            });
        });
    }
});
