/* ============================================
   JUILLIARD ACADEMY - FINANCE.JS
   Finance and Fee Management Module
   ============================================ */

function renderFinance() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const fees = Storage.get(Storage.KEYS.FEES, []);
  const payments = Storage.get(Storage.KEYS.PAYMENTS, []);

  const totalFees = fees.reduce((sum, f) => sum + (f.amount || 0), 0);
  const totalPaid = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const outstanding = totalFees - totalPaid;
  const collectionRate = totalFees > 0 ? Math.round((totalPaid / totalFees) * 100) : 0;

  content.innerHTML = `
    <div class="page-header">
      <h1>Finance</h1>
      <p>Manage fees, payments, and financial records.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info"><h4>Total Expected</h4><div class="stat-value">${Utils.formatCurrency(totalFees)}</div></div>
        <div class="stat-icon blue">💵</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Total Collected</h4><div class="stat-value">${Utils.formatCurrency(totalPaid)}</div></div>
        <div class="stat-icon green">✅</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Outstanding</h4><div class="stat-value">${Utils.formatCurrency(outstanding)}</div></div>
        <div class="stat-icon red">⚠️</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Collection Rate</h4><div class="stat-value">${collectionRate}%</div></div>
        <div class="stat-icon yellow">📊</div>
      </div>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showRecordPaymentModal()">💳 Record Payment</button>
      <button class="btn btn-secondary" onclick="exportData('payments')">📥 Export Payments</button>
    </div>

    <div class="card">
      <div class="card-header"><h3>Recent Payments</h3></div>
      <div class="card-body">
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Receipt</th>
                <th>Student</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
                <th>Reference</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${payments.slice(0, 20).map(p => {
                const student = students.find(s => s.id === p.studentId);
                return `
                  <tr>
                    <td><code style="background: var(--ja-gray-light); padding: 2px 8px; border-radius: 4px; font-size: 12px;">${p.id}</code></td>
                    <td>${student ? Utils.escapeHtml(student.firstName + ' ' + student.lastName) : p.studentId}</td>
                    <td><strong>${Utils.formatCurrency(p.amount)}</strong></td>
                    <td>${p.method}</td>
                    <td>${Utils.formatDate(p.date)}</td>
                    <td>${Utils.escapeHtml(p.reference || '-')}</td>
                    <td>
                      <button class="btn btn-sm btn-secondary" onclick="viewReceipt('${p.id}')">View Receipt</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function showRecordPaymentModal() {
  const students = Storage.get(Storage.KEYS.STUDENTS, []);

  const body = `
    <form id="record-payment-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">Student <span class="required">*</span></label>
          <select name="studentId" class="form-select" required>
            <option value="">Select Student</option>
            ${students.map(s => `<option value="${s.id}">${Utils.escapeHtml(s.firstName + ' ' + s.lastName)} (${s.id})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Amount <span class="required">*</span></label>
          <input type="number" name="amount" class="form-input" required min="1">
        </div>
        <div class="form-group">
          <label class="form-label">Payment Method</label>
          <select name="method" class="form-select">
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Card">Card</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Payment Date</label>
          <input type="date" name="date" class="form-input" value="${new Date().toISOString().split('T')[0]}">
        </div>
        <div class="form-group">
          <label class="form-label">Reference</label>
          <input type="text" name="reference" class="form-input">
        </div>
        <div class="form-group full-width">
          <label class="form-label">Notes</label>
          <textarea name="note" class="form-textarea"></textarea>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="recordPayment()">Record Payment</button>
  `;

  UI.showModal('Record Payment', body, footer);
}

function recordPayment() {
  const form = document.getElementById('record-payment-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.studentId || !data.amount || parseFloat(data.amount) <= 0) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const payments = Storage.get(Storage.KEYS.PAYMENTS, []);
  payments.push({
    id: Utils.generatePaymentId(),
    ...data,
    amount: parseFloat(data.amount)
  });

  Storage.set(Storage.KEYS.PAYMENTS, payments);
  UI.closeModal();
  showToast('Payment recorded successfully.', 'success');
  Notifications.create({ title: 'Payment Recorded', message: `Payment of ${Utils.formatCurrency(data.amount)} recorded for student ${data.studentId}.`, type: 'Finance' });
  renderFinance();
}

function viewReceipt(paymentId) {
  const payments = Storage.get(Storage.KEYS.PAYMENTS, []);
  const payment = payments.find(p => p.id === paymentId);
  if (!payment) return;

  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const student = students.find(s => s.id === payment.studentId);
  const fees = Storage.get(Storage.KEYS.FEES, []).filter(f => f.studentId === payment.studentId);
  const totalFees = fees.reduce((sum, f) => sum + (f.amount || 0), 0);
  const studentPayments = payments.filter(p => p.studentId === payment.studentId);
  const totalPaid = studentPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const balance = totalFees - totalPaid;

  const body = `
    <div class="receipt-print" id="receipt-content">
      <div class="receipt-print-header">
        <img src="assets/JA.png" alt="Juilliard Academy Logo" onerror="this.style.display='none'">
        <h2>JUILLIARD ACADEMY</h2>
        <p style="font-size: 11px; letter-spacing: 1px; margin-top: 4px;">EXPLORE • DISCOVER • SPARKLE</p>
      </div>
      <div class="receipt-print-row"><span>Receipt Number:</span><span>${payment.id}</span></div>
      <div class="receipt-print-row"><span>Student:</span><span>${student ? Utils.escapeHtml(student.firstName + ' ' + student.lastName) : payment.studentId}</span></div>
      <div class="receipt-print-row"><span>Student ID:</span><span>${payment.studentId}</span></div>
      <div class="receipt-print-row"><span>Amount:</span><span><strong>${Utils.formatCurrency(payment.amount)}</strong></span></div>
      <div class="receipt-print-row"><span>Payment Method:</span><span>${payment.method}</span></div>
      <div class="receipt-print-row"><span>Reference:</span><span>${Utils.escapeHtml(payment.reference || '-')}</span></div>
      <div class="receipt-print-row"><span>Date:</span><span>${Utils.formatDate(payment.date)}</span></div>
      <div class="receipt-print-row total"><span>Balance:</span><span>${Utils.formatCurrency(balance)}</span></div>
      <div class="receipt-print-footer">
        Thank you for your payment.<br>
        Juilliard Academy - Explore • Discover • Sparkle
      </div>
    </div>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Close</button>
    <button class="btn btn-primary" onclick="printReceipt()">🖨 Print Receipt</button>
  `;

  UI.showModal('Payment Receipt', body, footer);
}

function printReceipt() {
  const content = document.getElementById('receipt-content');
  if (!content) return;
  const win = window.open('', '_blank');
  win.document.write(`
    <html><head><title>Receipt - Juilliard Academy</title>
    <style>
      body { font-family: 'Consolas', monospace; padding: 40px; font-size: 13px; }
      img { max-width: 60px; }
    </style></head><body>${content.innerHTML}</body></html>
  `);
  win.document.close();
  win.print();
}
