document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('add-stock-form');
    const nameInput = document.getElementById('product-name');
    const qtyInput = document.getElementById('product-qty');
    const priceInput = document.getElementById('product-price');
    const tableBody = document.getElementById('inventory-body');
    const txnBody = document.getElementById('transactions-body');
    const clearBtn = document.getElementById('clear-data-btn');

    const statIncoming = document.getElementById('total-incoming');
    const statOutgoing = document.getElementById('total-outgoing');
    const statStock = document.getElementById('total-stock');

    // Login Elements
    const loginOverlay = document.getElementById('admin-login-overlay');
    const loginForm = document.getElementById('admin-login-form');
    const passwordInput = document.getElementById('admin-password');
    const loginError = document.getElementById('login-error');
    const adminMain = document.getElementById('admin-main');

    let inventory = JSON.parse(localStorage.getItem('adminInventory') || '{}');
    let transactions = JSON.parse(localStorage.getItem('invoiceTransactions') || '[]');

    function updateStats() {
        let totalIn = 0;
        let totalOut = 0;
        let totalCurrent = 0;

        // Process inventory objects
        Object.keys(inventory).forEach(key => {
            const item = inventory[key];
            totalIn += item.incoming || 0;
            totalOut += item.outgoing || 0;
            totalCurrent += (item.incoming || 0) - (item.outgoing || 0);
        });

        statIncoming.innerText = totalIn;
        statOutgoing.innerText = totalOut;
        statStock.innerText = totalCurrent;
    }

    function renderInventoryTable() {
        tableBody.innerHTML = '';

        const sortedKeys = Object.keys(inventory).sort();

        if (sortedKeys.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#94a3b8">No inventory data available.</td></tr>`;
            return;
        }

        sortedKeys.forEach(key => {
            const item = inventory[key];
            const currentStock = (item.incoming || 0) - (item.outgoing || 0);

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${item.name}</strong></td>
                <td class="col-num">₹${parseFloat(item.price || 0).toFixed(2)}</td>
                <td class="col-num" style="color: #10b981;">+${item.incoming || 0}</td>
                <td class="col-num" style="color: #ef4444;">-${item.outgoing || 0}</td>
                <td class="col-num" style="font-size: 1.1em; color: ${currentStock < 0 ? '#ef4444' : '#f8fafc'};">${currentStock}</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    function renderTransactionsTable() {
        txnBody.innerHTML = '';

        if (transactions.length === 0) {
            txnBody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:#94a3b8">No recent invoices generated.</td></tr>`;
            return;
        }

        // Show latest first
        const recentTxns = [...transactions].reverse().slice(0, 10);

        recentTxns.forEach(txn => {
            const tr = document.createElement('tr');

            // Format item list
            const itemList = txn.items.map(i => `${i.qty}x ${i.name}`).join(', ');

            tr.innerHTML = `
                <td><strong>${txn.id}</strong></td>
                <td>${txn.date}</td>
                <td style="max-width: 300px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${itemList}">${itemList || 'No items listed'}</td>
                <td><strong>${txn.total}</strong></td>
            `;
            txnBody.appendChild(tr);
        });
    }

    // Combine identical products matching history
    function syncOutgoingFromInvoices() {
        // We calculate outgoing primarily driven by transactions
        // Reset outgoing state temporarily and re-aggregate
        Object.keys(inventory).forEach(k => {
            inventory[k].outgoing = 0;
        });

        transactions.forEach(txn => {
            if (txn.items && Array.isArray(txn.items)) {
                txn.items.forEach(sold => {
                    const key = sold.name.toLowerCase().trim();
                    if (key === '') return;

                    if (!inventory[key]) {
                        inventory[key] = { name: sold.name, incoming: 0, outgoing: 0, price: 0 };
                    }
                    inventory[key].outgoing += (sold.qty || 0);
                });
            }
        });

        localStorage.setItem('adminInventory', JSON.stringify(inventory));
    }

    function init() {
        syncOutgoingFromInvoices();
        updateStats();
        renderInventoryTable();
        renderTransactionsTable();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const pNameStr = nameInput.value.trim();
        const pKey = pNameStr.toLowerCase();
        const pQty = parseInt(qtyInput.value) || 0;
        const pPrice = parseFloat(priceInput.value) || 0;

        if (pKey && pQty > 0) {
            if (!inventory[pKey]) {
                inventory[pKey] = { name: pNameStr, incoming: 0, outgoing: 0, price: pPrice };
            } else {
                inventory[pKey].price = pPrice; // Update price if exists
            }
            inventory[pKey].incoming += pQty;

            localStorage.setItem('adminInventory', JSON.stringify(inventory));
            form.reset();

            init(); // Update UI
        }
    });

    clearBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to clear ALL inventory and transaction history? This cannot be undone.")) {
            localStorage.removeItem('adminInventory');
            localStorage.removeItem('invoiceTransactions');
            inventory = {};
            transactions = [];
            init();
        }
    });

    // Login logic
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Hardcoded admin password for demo purposes
        if (passwordInput.value === 'admin123') {
            loginError.style.display = 'none';
            loginOverlay.style.display = 'none';
            adminMain.style.display = 'block';

            // Initialization happens after successful login
            init();
        } else {
            loginError.style.display = 'block';
            passwordInput.value = '';
            passwordInput.focus();
        }
    });

});
