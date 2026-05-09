import { setupCloudinaryUpload } from './cloudinary-upload.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";

// ── Firebase Init ──
const firebaseConfig = {
  apiKey: "AIzaSyD3H-wpPy8DLwLT1okbyOIj5WV46DYHyDc",
  authDomain: "shophub-876fb.firebaseapp.com",
  projectId: "shophub-876fb",
  storageBucket: "shophub-876fb.firebasestorage.app",
  messagingSenderId: "124038236968",
  appId: "1:124038236968:web:471ea2c9e02213d5ed5e1d",
  measurementId: "G-J4WNYX63VZ"
};
const fbApp = initializeApp(firebaseConfig, 'admin-app');
const db = getFirestore(fbApp);
const adminAuth = getAuth(fbApp);

// ── Mock Data ──
const mockOrders = [
  { id: 'ORD-9001', customer: 'Alex Johnson', date: '2026-05-09', items: 3, total: 320,   status: 'completed'  },
  { id: 'ORD-9002', customer: 'Sarah Smith',  date: '2026-05-09', items: 1, total: 1299,  status: 'processing' },
  { id: 'ORD-9003', customer: 'Michael Brown',date: '2026-05-08', items: 2, total: 150,   status: 'pending'    },
  { id: 'ORD-9004', customer: 'Emily Davis',  date: '2026-05-08', items: 1, total: 8500,  status: 'completed'  },
  { id: 'ORD-9005', customer: 'David Wilson', date: '2026-05-07', items: 4, total: 450,   status: 'completed'  },
  { id: 'ORD-9006', customer: 'Lisa Chen',    date: '2026-05-07', items: 2, total: 199,   status: 'processing' },
  { id: 'ORD-9007', customer: 'James Lee',    date: '2026-05-06', items: 1, total: 89,    status: 'pending'    },
  { id: 'ORD-9008', customer: 'Anna Park',    date: '2026-05-06', items: 5, total: 1750,  status: 'cancelled'  },
  { id: 'ORD-9009', customer: 'Tom Hardy',    date: '2026-05-05', items: 2, total: 340,   status: 'completed'  },
  { id: 'ORD-9010', customer: 'Nina Patel',   date: '2026-05-05', items: 3, total: 620,   status: 'completed'  },
];

const mockCustomers = [
  { id: 'CUS-001', name: 'Alex Johnson', email: 'alex@email.com',   phone: '+1 555 0101' },
  { id: 'CUS-002', name: 'Sarah Smith',  email: 'sarah@email.com',  phone: '+1 555 0102' },
  { id: 'CUS-003', name: 'Michael Brown',email: 'mike@email.com',   phone: '+1 555 0103' },
  { id: 'CUS-004', name: 'Emily Davis',  email: 'emily@email.com',  phone: '+1 555 0104' },
  { id: 'CUS-005', name: 'David Wilson', email: 'david@email.com',  phone: '+1 555 0105' },
  { id: 'CUS-006', name: 'Lisa Chen',    email: 'lisa@email.com',   phone: '+1 555 0106' },
];

// ── DOMContentLoaded ──
document.addEventListener('DOMContentLoaded', () => {

  // ===========================
  // 1. SIDEBAR NAVIGATION
  // ===========================
  const sidebarItems = document.querySelectorAll('#sidebar ul li');
  const views = document.querySelectorAll('.view-section');

  sidebarItems.forEach(item => {
    item.addEventListener('click', () => {
      sidebarItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const targetView = item.getAttribute('data-view');
      views.forEach(v => v.style.display = 'none');
      document.getElementById(targetView).style.display = 'block';

      // Lazy-load content
      if (targetView === 'analytics-view') initCharts();
      if (targetView === 'products-view') renderAdminProducts();
      if (targetView === 'orders-view') renderAllOrders();
      if (targetView === 'customers-view') renderCustomers();
    });
  });

  // ===========================
  // 2. DASHBOARD OVERVIEW
  // ===========================
  function updateStats() {
    const totalSales = mockOrders.reduce((s, o) => s + o.total, 0);
    const pending = mockOrders.filter(o => o.status === 'pending').length;
    const productCount = window.productsData ? window.productsData.length : 0;

    document.getElementById('val-sales').textContent = '$' + totalSales.toLocaleString();
    document.getElementById('val-customers').textContent = mockCustomers.length;
    document.getElementById('val-pending').textContent = pending;
    document.getElementById('val-products').textContent = productCount;
  }
  updateStats();

  // Render recent orders (top 5)
  function renderRecentOrders() {
    const tbody = document.getElementById('recent-orders-body');
    tbody.innerHTML = mockOrders.slice(0, 5).map(o => `
      <tr>
        <td>#${o.id}</td><td>${o.customer}</td><td>${o.date}</td>
        <td>$${o.total.toLocaleString()}</td>
        <td><span class="status ${o.status}">${o.status}</span></td>
      </tr>`).join('');
  }
  renderRecentOrders();

  // ── Clickable stat cards ──
  const detailPanel = document.getElementById('detail-panel');
  const detailTitle = document.getElementById('detail-panel-title');
  const detailBody  = document.getElementById('detail-panel-body');

  document.getElementById('stat-sales').addEventListener('click', () => {
    detailPanel.style.display = 'block';
    detailTitle.textContent = 'Sales Breakdown';
    const completed = mockOrders.filter(o => o.status === 'completed');
    detailBody.innerHTML = `<table><thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Date</th></tr></thead><tbody>` +
      completed.map(o => `<tr><td>#${o.id}</td><td>${o.customer}</td><td>$${o.total.toLocaleString()}</td><td>${o.date}</td></tr>`).join('') +
      `</tbody></table>`;
  });

  document.getElementById('stat-customers').addEventListener('click', () => {
    detailPanel.style.display = 'block';
    detailTitle.textContent = 'Customer List';
    detailBody.innerHTML = `<table><thead><tr><th>ID</th><th>Name</th><th>Email</th></tr></thead><tbody>` +
      mockCustomers.map(c => `<tr><td>${c.id}</td><td>${c.name}</td><td>${c.email}</td></tr>`).join('') +
      `</tbody></table>`;
  });

  document.getElementById('stat-pending').addEventListener('click', () => {
    detailPanel.style.display = 'block';
    detailTitle.textContent = 'Pending Orders';
    const pending = mockOrders.filter(o => o.status === 'pending');
    detailBody.innerHTML = `<table><thead><tr><th>Order</th><th>Customer</th><th>Total</th></tr></thead><tbody>` +
      pending.map(o => `<tr><td>#${o.id}</td><td>${o.customer}</td><td>$${o.total.toLocaleString()}</td></tr>`).join('') +
      `</tbody></table>`;
  });

  document.getElementById('stat-products').addEventListener('click', () => {
    sidebarItems.forEach(i => i.classList.remove('active'));
    sidebarItems[1].classList.add('active');
    views.forEach(v => v.style.display = 'none');
    document.getElementById('products-view').style.display = 'block';
    renderAdminProducts();
  });

  document.getElementById('detail-panel-close').addEventListener('click', () => {
    detailPanel.style.display = 'none';
  });

  // ===========================
  // 3. EXPORT REPORT (CSV)
  // ===========================
  document.getElementById('btn-export').addEventListener('click', () => exportCSV(mockOrders, 'shophub-report'));
  document.getElementById('btn-export-orders').addEventListener('click', () => exportCSV(mockOrders, 'shophub-orders'));

  function exportCSV(data, filename) {
    const headers = ['Order ID', 'Customer', 'Date', 'Items', 'Total', 'Status'];
    const rows = data.map(o => [`#${o.id}`, o.customer, o.date, o.items, `$${o.total}`, o.status]);
    let csv = headers.join(',') + '\n' + rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${filename}.csv`; a.click();
    URL.revokeObjectURL(url);
    if (window.showPopup) window.showPopup('Export Complete', `${filename}.csv has been downloaded.`, 'success');
  }

  // ===========================
  // 4. PRODUCTS (Firestore + Cloudinary)
  // ===========================
  const dropZone = document.getElementById('admin-drop-zone');
  const fileInput = document.getElementById('admin-file-input');
  const hiddenUrlInput = document.getElementById('prod-image');
  let clearZone = null;
  if (dropZone && fileInput && hiddenUrlInput) {
    clearZone = setupCloudinaryUpload(dropZone, fileInput, hiddenUrlInput);
  }

  document.getElementById('btn-add-product').addEventListener('click', () => {
    const sec = document.getElementById('add-product-section');
    sec.style.display = sec.style.display === 'none' ? 'block' : 'none';
  });

  document.getElementById('add-product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const newProduct = {
      name: document.getElementById('prod-name').value,
      price: parseFloat(document.getElementById('prod-price').value),
      category: document.getElementById('prod-category').value,
      image: document.getElementById('prod-image').value || 'https://via.placeholder.com/300',
      description: document.getElementById('prod-desc').value,
      createdAt: new Date().toISOString()
    };

    // Save to Firestore
    try {
      await addDoc(collection(db, 'products'), newProduct);
      if (window.showPopup) window.showPopup('Product Saved', 'Product has been saved to Firestore successfully.', 'success');
    } catch (err) {
      console.error('Firestore save error:', err);
      if (window.showPopup) window.showPopup('Firestore Error', 'Product added locally. Error: ' + err.message, 'warning');
    }

    // Also add to local data for instant UI update
    newProduct.id = window.productsData.length > 0 ? Math.max(...window.productsData.map(p => p.id)) + 1 : 1;
    window.productsData.push(newProduct);

    document.getElementById('add-product-form').reset();
    if (clearZone) clearZone();
    document.getElementById('add-product-section').style.display = 'none';
    renderAdminProducts();
    updateStats();
  });

  function renderAdminProducts() {
    const tbody = document.querySelector('#admin-products-table tbody');
    tbody.innerHTML = '';
    if (!window.productsData || window.productsData.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;">No products yet.</td></tr>';
      return;
    }
    window.productsData.forEach(prod => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>#${prod.id}</td>
        <td><img src="${prod.image}" alt="${prod.name}" style="width:50px;height:50px;object-fit:cover;border-radius:6px;"></td>
        <td>${prod.name}</td>
        <td style="text-transform:capitalize;">${prod.category}</td>
        <td>$${prod.price}</td>
        <td>
          <button class="action-btn" title="Edit"><i class="fas fa-edit"></i></button>
          <button class="action-btn delete" title="Delete" onclick="window._deleteProduct(${prod.id})"><i class="fas fa-trash"></i></button>
        </td>`;
      tbody.appendChild(tr);
    });
  }

  window._deleteProduct = (id) => {
    if (!confirm('Delete this product?')) return;
    window.productsData = window.productsData.filter(p => p.id !== id);
    renderAdminProducts();
    updateStats();
  };

  // Load from Firestore on init
  async function loadFirestoreProducts() {
    try {
      const snapshot = await getDocs(collection(db, 'products'));
      snapshot.forEach(docSnap => {
        const data = docSnap.data();
        const exists = window.productsData.find(p => p.name === data.name && p.price === data.price);
        if (!exists) {
          data.id = window.productsData.length > 0 ? Math.max(...window.productsData.map(p => p.id)) + 1 : 1;
          window.productsData.push(data);
        }
      });
      updateStats();
    } catch (e) {
      console.log('Firestore products load:', e.message);
    }
  }
  loadFirestoreProducts();

  // ===========================
  // 5. ORDERS VIEW
  // ===========================
  function renderAllOrders() {
    const tbody = document.getElementById('all-orders-body');
    tbody.innerHTML = mockOrders.map(o => `
      <tr>
        <td>#${o.id}</td><td>${o.customer}</td><td>${o.date}</td><td>${o.items}</td>
        <td>$${o.total.toLocaleString()}</td>
        <td><span class="status ${o.status}">${o.status}</span></td>
        <td>
          <label class="toggle"><input type="checkbox" ${o.status === 'completed' ? 'checked' : ''} onchange="window._toggleOrder('${o.id}', this.checked)"><span class="toggle-slider"></span></label>
        </td>
      </tr>`).join('');
  }

  window._toggleOrder = (id, checked) => {
    const order = mockOrders.find(o => o.id === id);
    if (order) {
      order.status = checked ? 'completed' : 'pending';
      renderAllOrders();
      renderRecentOrders();
      updateStats();
    }
  };

  // ===========================
  // 6. CUSTOMERS VIEW
  // ===========================
  function renderCustomers() {
    const grid = document.getElementById('customers-grid');
    grid.innerHTML = mockCustomers.map(c => `
      <div class="customer-card">
        <div class="customer-avatar">${c.name.charAt(0)}</div>
        <div class="customer-meta">
          <h4>${c.name}</h4>
          <p>${c.email}</p>
          <p style="font-size:0.75rem;color:var(--text-secondary);">${c.id} • ${c.phone}</p>
        </div>
      </div>`).join('');
  }

  document.getElementById('btn-create-customer').addEventListener('click', () => {
    const sec = document.getElementById('create-customer-section');
    sec.style.display = sec.style.display === 'none' ? 'block' : 'none';
  });

  document.getElementById('create-customer-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('cust-name').value;
    const email = document.getElementById('cust-email').value;
    const password = document.getElementById('cust-password').value;
    const phone = document.getElementById('cust-phone').value;

    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Creating...';
    btn.disabled = true;

    try {
      // Create user in Firebase Auth
      await createUserWithEmailAndPassword(adminAuth, email, password);
      
      // Save to Firestore
      await addDoc(collection(db, 'customers'), { name, email, phone, createdAt: new Date().toISOString() });

      // Add to local list
      mockCustomers.push({ id: `CUS-${String(mockCustomers.length + 1).padStart(3, '0')}`, name, email, phone });
      
      if (window.showPopup) window.showPopup('Account Created', `Customer ${name} has been registered successfully.`, 'success');
      document.getElementById('create-customer-form').reset();
      document.getElementById('create-customer-section').style.display = 'none';
      renderCustomers();
      updateStats();
    } catch (err) {
      if (window.showPopup) window.showPopup('Error', err.message, 'error');
    } finally {
      btn.textContent = 'Create Account';
      btn.disabled = false;
    }
  });

  // ===========================
  // 7. ANALYTICS (Chart.js)
  // ===========================
  let chartsInitialized = false;

  function initCharts() {
    if (chartsInitialized) return;
    chartsInitialized = true;

    const primary = '#2ea1ff';
    const accent = '#ff4757';
    const green = '#2ed573';
    const orange = '#ffa502';

    // Sales Overview (Line)
    new Chart(document.getElementById('chart-sales'), {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
          label: 'Revenue ($)',
          data: [4200, 5100, 6800, 5400, 7200, 8300, 7800, 9100, 8500, 10200, 11400, 12800],
          borderColor: primary, backgroundColor: primary + '20',
          tension: 0.4, fill: true, pointRadius: 4
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });

    // Orders by Status (Doughnut)
    const statusCounts = { completed: 0, processing: 0, pending: 0, cancelled: 0 };
    mockOrders.forEach(o => statusCounts[o.status]++);
    new Chart(document.getElementById('chart-orders'), {
      type: 'doughnut',
      data: {
        labels: ['Completed','Processing','Pending','Cancelled'],
        datasets: [{ data: Object.values(statusCounts), backgroundColor: [green, primary, orange, accent] }]
      },
      options: { responsive: true, cutout: '60%' }
    });

    // Revenue by Category (Bar)
    const catData = {};
    if (window.productsData) window.productsData.forEach(p => { catData[p.category] = (catData[p.category] || 0) + p.price; });
    new Chart(document.getElementById('chart-category'), {
      type: 'bar',
      data: {
        labels: Object.keys(catData).map(c => c.charAt(0).toUpperCase() + c.slice(1)),
        datasets: [{ label: 'Revenue ($)', data: Object.values(catData), backgroundColor: [primary, accent, green, orange], borderRadius: 6 }]
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });

    // Customer Growth (Line)
    new Chart(document.getElementById('chart-customers'), {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
          label: 'Customers',
          data: [120, 190, 250, 310, 342, 405],
          borderColor: green, backgroundColor: green + '20',
          tension: 0.4, fill: true, pointRadius: 4
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });
  }

  // ===========================
  // 8. SETTINGS
  // ===========================
  document.getElementById('settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const storeName = document.getElementById('set-store').value;
    const email = document.getElementById('set-email').value;
    
    // Save to localStorage for persistence
    localStorage.setItem('shophub_settings', JSON.stringify({ storeName, email }));
    if (window.showPopup) window.showPopup('Settings Saved', 'Your settings have been updated.', 'success');
  });

  // Load saved settings
  const savedSettings = JSON.parse(localStorage.getItem('shophub_settings') || '{}');
  if (savedSettings.storeName) document.getElementById('set-store').value = savedSettings.storeName;
  if (savedSettings.email) document.getElementById('set-email').value = savedSettings.email;

}); // end DOMContentLoaded
