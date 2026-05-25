document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // DOM Elements
    // ----------------------------------------------------
    const itemsBody = document.getElementById('items-body');
    const addItemBtn = document.getElementById('add-item-btn');
    const subtotalDisplay = document.getElementById('subtotal-display');
    const taxDisplay = document.getElementById('tax-display');
    const grandTotalDisplay = document.getElementById('grand-total-display');
    const taxRateInput = document.getElementById('tax-rate');
    const downloadBtn = document.getElementById('download-btn');
    const printBtn = document.getElementById('print-btn');

    const invoiceNumber = document.getElementById('invoice-number');
    const invoiceDate = document.getElementById('invoice-date');

    // ----------------------------------------------------
    // Initialization
    // ----------------------------------------------------
    function init() {
        // Auto-generate invoice number (format: IFT- 01 to 1000)
        let currentNum = parseInt(localStorage.getItem('invoiceCurrentNum')) || 1;
        if (currentNum > 1000) {
            currentNum = 1;
        }

        const formattedNum = String(currentNum).padStart(2, '0');
        invoiceNumber.value = `IFT- ${formattedNum}`;

        // Auto-set current date
        const today = new Date().toISOString().split('T')[0];
        invoiceDate.value = today;

        // Populate generic autocomplete
        populateProductDatalist();

        // Add the first empty item row
        addNewItem();
    }

    // Populate Datalist
    function populateProductDatalist() {
        const datalist = document.getElementById('admin-product-list');
        if (!datalist) return;

        datalist.innerHTML = '';
        const inventory = JSON.parse(localStorage.getItem('adminInventory') || '{}');

        Object.keys(inventory).forEach(key => {
            const item = inventory[key];
            const option = document.createElement('option');
            option.value = item.name;
            datalist.appendChild(option);
        });
    }

    // ----------------------------------------------------
    // Operations
    // ----------------------------------------------------

    // Add New Item Row
    function addNewItem() {
        const tr = document.createElement('tr');

        // Use a slight entrance animation
        tr.style.opacity = '0';
        tr.style.transform = 'translateY(10px)';

        tr.innerHTML = `
            <td class="col-name">
                <input type="text" class="editable-input item-name" list="admin-product-list" placeholder="Item Name / Description">
            </td>
            <td class="col-qty">
                <input type="number" class="editable-input item-qty" value="1" min="1">
            </td>
            <td class="col-price">
                <input type="number" class="editable-input item-price" value="0.00" min="0" step="0.01">
            </td>
            <td class="col-total">
                <span class="item-row-total">₹0.00</span>
            </td>
            <td class="col-action action-col">
                <button class="delete-btn" title="Remove Item">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;

        // Attach Event listeners dynamically for the new inputs
        const qtyInput = tr.querySelector('.item-qty');
        const priceInput = tr.querySelector('.item-price');
        const deleteBtn = tr.querySelector('.delete-btn');
        const nameInput = tr.querySelector('.item-name');

        qtyInput.addEventListener('input', calculateTotals);
        priceInput.addEventListener('input', calculateTotals);

        // Auto-fill price when product from datalist is selected or typed
        nameInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase().trim();
            const inventory = JSON.parse(localStorage.getItem('adminInventory') || '{}');
            if (inventory[val] && inventory[val].price !== undefined) {
                // Only overwrite if it's currently 0.00 to prevent annoying users who already typed a price
                if (priceInput.value === '0.00' || priceInput.value === '0') {
                    priceInput.value = parseFloat(inventory[val].price).toFixed(2);
                    calculateTotals();
                }
            }
        });

        deleteBtn.addEventListener('click', () => {
            // Apply scale down animation before removing
            tr.style.transform = 'scale(0.95)';
            tr.style.opacity = '0';
            setTimeout(() => {
                tr.remove();
                calculateTotals();
            }, 300);
        });

        itemsBody.appendChild(tr);

        // Trigger CSS transition
        setTimeout(() => {
            tr.style.transition = 'all 0.3s ease';
            tr.style.opacity = '1';
            tr.style.transform = 'translateY(0)';
        }, 10);
    }

    // Format Number to Currency
    function formatMoney(amount) {
        return '₹' + parseFloat(amount).toFixed(2);
    }

    // Calculate all totals
    function calculateTotals() {
        let subtotal = 0;
        const rows = document.querySelectorAll('#items-body tr');

        rows.forEach(row => {
            const qty = parseFloat(row.querySelector('.item-qty').value) || 0;
            const price = parseFloat(row.querySelector('.item-price').value) || 0;
            const total = qty * price;

            row.querySelector('.item-row-total').textContent = formatMoney(total);
            subtotal += total;
        });

        const taxRate = parseFloat(taxRateInput.value) || 0;
        const taxAmount = subtotal * (taxRate / 100);
        const grandTotal = subtotal + taxAmount;

        // Update DOM Displays
        subtotalDisplay.textContent = formatMoney(subtotal);
        taxDisplay.textContent = formatMoney(taxAmount);
        grandTotalDisplay.textContent = formatMoney(grandTotal);
    }

    // ----------------------------------------------------
    // PDF Generation
    // ----------------------------------------------------
    downloadBtn.addEventListener('click', async () => {
        const invoiceContent = document.getElementById('invoice-content');

        // Save original text and show loading state
        const originalBtnHTML = downloadBtn.innerHTML;
        downloadBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing...`;
        downloadBtn.disabled = true;

        let replacements = [];

        try {
            // Track outgoing items for the ADMIN dashboard before generating the PDF
            const outgoingItems = [];
            const rows = document.querySelectorAll('#items-body tr');
            rows.forEach(row => {
                const nameInput = row.querySelector('.item-name');
                const qtyInput = row.querySelector('.item-qty');

                if (nameInput && nameInput.value.trim() !== '') {
                    outgoingItems.push({
                        name: nameInput.value.trim(),
                        qty: parseInt(qtyInput.value) || 0
                    });
                }
            });

            // Save transaction record to local storage
            if (outgoingItems.length > 0) {
                const existingTransactions = JSON.parse(localStorage.getItem('invoiceTransactions') || '[]');
                existingTransactions.push({
                    id: invoiceNumber.value,
                    date: invoiceDate.value || new Date().toISOString().split('T')[0],
                    items: outgoingItems,
                    total: document.getElementById('grand-total-display').innerText
                });
                localStorage.setItem('invoiceTransactions', JSON.stringify(existingTransactions));
            }

            // Scroll to top to ensure html2canvas captures everything properly
            window.scrollTo(0, 0);

            // Add custom class to body so descendant CSS selectors work correctly
            document.body.classList.add('pdf-export-mode');

            // Temporarily fix table container to avoid scrollbars in canvas
            const tableContainer = document.querySelector('.items-section');
            const originalTableStyle = tableContainer.getAttribute('style') || '';
            tableContainer.style.overflow = 'visible';
            tableContainer.style.width = '100%';

            const tableEl = document.getElementById('invoice-table');
            const originalTableWidth = tableEl.style.width;
            tableEl.style.width = '100%';

            // Workaround for html2canvas capturing inputs: Replace them with text elements temporarily for perfect rendering
            const inputs = invoiceContent.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                if (input.type === 'file' || input.hidden || input.style.display === 'none') return;

                const rep = document.createElement(input.tagName === 'TEXTAREA' ? 'div' : 'span');
                rep.textContent = input.value;
                rep.className = input.className;

                const computed = window.getComputedStyle(input);
                rep.style.display = input.tagName === 'TEXTAREA' ? 'block' : 'inline-block';
                rep.style.width = computed.width;
                rep.style.textAlign = computed.textAlign;
                rep.style.boxSizing = 'border-box';
                rep.style.whiteSpace = input.tagName === 'TEXTAREA' ? 'pre-wrap' : 'pre';
                rep.style.wordBreak = 'break-word';
                rep.style.lineHeight = 'normal';
                rep.style.padding = computed.padding;

                if (input.id) {
                    rep.id = input.id;
                    input.removeAttribute('id');
                }

                input.parentNode.insertBefore(rep, input.nextSibling);

                replacements.push({
                    input: input,
                    replacement: rep,
                    originalDisplay: input.style.display,
                    originalId: rep.id
                });

                input.style.display = 'none';
            });

            // Allow DOM to repaint styles
            await new Promise(resolve => setTimeout(resolve, 150));

            // Generate Canvas
            const canvas = await html2canvas(invoiceContent, {
                scale: 4, // 4x scale for maximum resolution & clarity
                useCORS: true,
                backgroundColor: '#ffffff', // Force white background
                windowWidth: 800, // Forces renderer to act like it's on a wide monitor to prevent layout breaks on small phones
                logging: false,
                onclone: (clonedDoc) => {
                    // Specific fix to ignore box-shadows or scaling on the clone if needed
                    const clonedInvoice = clonedDoc.getElementById('invoice-content');
                    if (clonedInvoice) {
                        clonedInvoice.style.transform = 'none';
                        clonedInvoice.style.width = '800px';       // Ensure consistent desktop width inside clone
                        clonedInvoice.style.maxWidth = 'none';     // Override responsiveness constraints
                        clonedInvoice.style.margin = '0';
                    }
                }
            });

            const imgData = canvas.toDataURL('image/png', 1.0); // max quality PNG

            // Generate PDF (A4 Format)
            // 'p' = portrait, 'mm' = millimeters, 'a4' = standardized page
            const pdf = new jspdf.jsPDF('p', 'mm', 'a4');

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            // Using FAST compression to balance the large 4x image size
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');

            // Securely name and save pdf
            const fileName = invoiceNumber.value ? `Invoice_${invoiceNumber.value}.pdf` : 'Invoice.pdf';
            pdf.save(fileName);

            // Increment invoice number for next load and update on screen
            const currentNumMatch = invoiceNumber.value.match(/\d+/);
            if (currentNumMatch) {
                let currentNum = parseInt(currentNumMatch[0], 10);
                let nextNum = currentNum + 1;
                if (nextNum > 1000) {
                    nextNum = 1;
                }
                localStorage.setItem('invoiceCurrentNum', nextNum);

                // Automatically update the number on screen for the next order
                const formattedNum = String(nextNum).padStart(2, '0');
                invoiceNumber.value = `IFT- ${formattedNum}`;
            }

            // Return to the fresh billing page after download
            setTimeout(() => {
                window.location.reload();
            }, 1000);

        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('An error occurred while generating the PDF.');
        } finally {
            // Restore inputs
            replacements.forEach(item => {
                item.input.style.display = item.originalDisplay;
                if (item.originalId) {
                    item.input.setAttribute('id', item.originalId);
                }
                item.replacement.remove();
            });

            // Restore table styling
            if (originalTableStyle) {
                tableContainer.setAttribute('style', originalTableStyle);
            } else {
                tableContainer.removeAttribute('style');
            }
            tableEl.style.width = originalTableWidth;

            // Restore UI state
            document.body.classList.remove('pdf-export-mode');
            downloadBtn.innerHTML = originalBtnHTML;
            downloadBtn.disabled = false;
        }
    });

    // ----------------------------------------------------
    // Event Listeners
    // ----------------------------------------------------
    taxRateInput.addEventListener('input', calculateTotals);
    addItemBtn.addEventListener('click', addNewItem);

    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // Intercept native print events (Ctrl+P) to apply our clean styling
    window.addEventListener('beforeprint', () => {
        document.body.classList.add('pdf-export-mode');
        const header = document.querySelector('.app-header');
        if (header) header.style.display = 'none';

        // Ensure styling applies before print dialog locks thread
        // Some browsers might need inputs converted to spans for perfect print if inputs have scrollbars, 
        // but modern browsers print standard styled inputs fine.
    });

    window.addEventListener('afterprint', () => {
        document.body.classList.remove('pdf-export-mode');
        const header = document.querySelector('.app-header');
        if (header) header.style.display = 'flex';
    });

    // Allow user to manually update the sequence
    invoiceNumber.addEventListener('change', (e) => {
        const val = e.target.value;
        const numMatch = val.match(/\d+/);
        if (numMatch) {
            localStorage.setItem('invoiceCurrentNum', parseInt(numMatch[0], 10));
        }
    });

    // ----------------------------------------------------
    // Logo Upload
    // ----------------------------------------------------
    const logoUpload = document.getElementById('logo-upload');
    const logoLabel = document.getElementById('logo-label');
    const logoPreviewContainer = document.getElementById('logo-preview-container');
    const logoPreview = document.getElementById('logo-preview');
    const removeLogoBtn = document.getElementById('remove-logo');

    logoUpload.addEventListener('change', function () {
        if (this.files && this.files[0]) {
            const reader = new FileReader();
            reader.onload = function (e) {
                logoPreview.src = e.target.result;
                logoPreviewContainer.style.display = 'inline-block';
                logoLabel.style.display = 'none';
            };
            reader.readAsDataURL(this.files[0]);
        }
    });

    removeLogoBtn.addEventListener('click', () => {
        logoUpload.value = '';
        logoPreview.src = '';
        logoPreviewContainer.style.display = 'none';
        logoLabel.style.display = 'inline-flex';
    });



    // Boot App
    init();
});
