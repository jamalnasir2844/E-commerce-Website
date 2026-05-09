import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";

document.addEventListener('DOMContentLoaded', () => {
    const auth = getAuth();
    const userEmailEl = document.getElementById('user-email');
    const ordersListEl = document.getElementById('orders-list');

    onAuthStateChanged(auth, (user) => {
        if (user) {
            userEmailEl.textContent = user.email;
            renderMockOrders();
        } else {
            // Redirect to sign in if not logged in
            window.location.href = 'signin.html';
        }
    });

    function renderMockOrders() {
        const mockOrders = [
            {
                id: 'ORD-8392',
                date: 'May 09, 2026',
                status: 'delivered',
                total: 320.00,
                items: [
                    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
                    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80'
                ]
            },
            {
                id: 'ORD-8104',
                date: 'April 22, 2026',
                status: 'processing',
                total: 1299.00,
                items: [
                    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80'
                ]
            }
        ];

        ordersListEl.innerHTML = '';
        mockOrders.forEach(order => {
            const card = document.createElement('div');
            card.className = 'order-card';
            
            const imagesHtml = order.items.map(img => `<img src="${img}" class="order-item-img">`).join('');
            
            card.innerHTML = `
                <div class="order-header">
                    <span>Order #${order.id}</span>
                    <span class="order-status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
                </div>
                <div style="color: var(--text-secondary); margin-bottom: 10px;">
                    Placed on ${order.date}
                </div>
                <div style="font-weight: bold;">
                    Total: $${order.total.toFixed(2)}
                </div>
                <div class="order-items">
                    ${imagesHtml}
                </div>
            `;
            ordersListEl.appendChild(card);
        });
    }
});
