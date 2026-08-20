/* ============================================
   JUILLIARD ACADEMY - LIBRARY.JS
   Library Management Module
   ============================================ */

function renderLibrary() {
  const content = document.getElementById('page-content');
  if (!content) return;

  const books = Storage.get(Storage.KEYS.BOOKS, []);
  const loans = Storage.get(Storage.KEYS.LOANS, []);

  const borrowed = loans.filter(l => l.status === 'Borrowed');
  const overdue = loans.filter(l => l.status === 'Overdue');
  const available = books.reduce((sum, b) => sum + (b.available || 0), 0);

  content.innerHTML = `
    <div class="page-header">
      <h1>Library</h1>
      <p>Manage books and borrowing records.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info"><h4>Total Books</h4><div class="stat-value">${books.length}</div></div>
        <div class="stat-icon blue">📚</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Available</h4><div class="stat-value">${available}</div></div>
        <div class="stat-icon green">✅</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Borrowed</h4><div class="stat-value">${borrowed.length}</div></div>
        <div class="stat-icon yellow">📖</div>
      </div>
      <div class="stat-card">
        <div class="stat-info"><h4>Overdue</h4><div class="stat-value">${overdue.length}</div></div>
        <div class="stat-icon red">⚠️</div>
      </div>
    </div>

    <div class="page-actions">
      <button class="btn btn-primary" onclick="showAddBookModal()">➕ Add Book</button>
      <button class="btn btn-secondary" onclick="showRecordLoanModal()">📋 Record Loan</button>
    </div>

    <div class="grid grid-cols-4">
      ${books.map(b => `
        <div class="book-card">
          <div class="book-title">${Utils.escapeHtml(b.title)}</div>
          <div class="book-author">by ${Utils.escapeHtml(b.author)}</div>
          <div class="book-meta">
            <span class="badge badge-info">${b.category}</span>
            <span>Available: ${b.available}/${b.quantity}</span>
          </div>
          <div style="font-size: 12px; color: var(--ja-gray); margin-top: 8px;">
            ISBN: ${b.isbn} | Shelf: ${b.shelf} | Condition: ${b.condition}
          </div>
        </div>
      `).join('')}
    </div>

    <div class="card" style="margin-top: 24px;">
      <div class="card-header"><h3>Recent Loans</h3></div>
      <div class="card-body">
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Loan ID</th>
                <th>Student</th>
                <th>Book</th>
                <th>Borrow Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${loans.slice(0, 20).map(l => {
                const student = Storage.get(Storage.KEYS.STUDENTS, []).find(s => s.id === l.studentId);
                const book = books.find(b => b.id === l.bookId);
                return `
                  <tr>
                    <td><code style="background: var(--ja-gray-light); padding: 2px 8px; border-radius: 4px; font-size: 12px;">${l.id}</code></td>
                    <td>${student ? Utils.escapeHtml(student.firstName + ' ' + student.lastName) : l.studentId}</td>
                    <td>${book ? Utils.escapeHtml(book.title) : l.bookId}</td>
                    <td>${Utils.formatDate(l.borrowDate)}</td>
                    <td>${Utils.formatDate(l.dueDate)}</td>
                    <td>${l.returnDate ? Utils.formatDate(l.returnDate) : '-'}</td>
                    <td><span class="badge ${l.status === 'Borrowed' ? 'badge-info' : l.status === 'Overdue' ? 'badge-danger' : 'badge-success'}">${l.status}</span></td>
                    <td>
                      ${l.status !== 'Returned' ? `<button class="btn btn-sm btn-success" onclick="returnBook('${l.id}')">Return</button>` : '-'}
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

function showAddBookModal() {
  const body = `
    <form id="add-book-form">
      <div class="settings-form-grid">
        <div class="form-group full-width">
          <label class="form-label">Title <span class="required">*</span></label>
          <input type="text" name="title" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Author <span class="required">*</span></label>
          <input type="text" name="author" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label">Category</label>
          <input type="text" name="category" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Publisher</label>
          <input type="text" name="publisher" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">ISBN</label>
          <input type="text" name="isbn" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Quantity</label>
          <input type="number" name="quantity" class="form-input" value="1" min="1">
        </div>
        <div class="form-group">
          <label class="form-label">Shelf</label>
          <input type="text" name="shelf" class="form-input">
        </div>
        <div class="form-group">
          <label class="form-label">Condition</label>
          <select name="condition" class="form-select">
            <option value="New">New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
            <option value="Poor">Poor</option>
          </select>
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveBook()">Add Book</button>
  `;

  UI.showModal('Add Book', body, footer);
}

function saveBook() {
  const form = document.getElementById('add-book-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.title || !data.author) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const books = Storage.get(Storage.KEYS.BOOKS, []);
  const maxNum = books.reduce((max, b) => {
    const num = parseInt(b.id.replace('BK', ''), 10);
    return num > max ? num : max;
  }, 0);

  const quantity = parseInt(data.quantity) || 1;

  books.push({
    id: `BK${String(maxNum + 1).padStart(3, '0')}`,
    ...data,
    quantity,
    available: quantity
  });

  Storage.set(Storage.KEYS.BOOKS, books);
  UI.closeModal();
  showToast('Book added successfully.', 'success');
  renderLibrary();
}

function showRecordLoanModal() {
  const students = Storage.get(Storage.KEYS.STUDENTS, []);
  const books = Storage.get(Storage.KEYS.BOOKS, []).filter(b => (b.available || 0) > 0);

  const body = `
    <form id="record-loan-form">
      <div class="settings-form-grid">
        <div class="form-group">
          <label class="form-label">Student <span class="required">*</span></label>
          <select name="studentId" class="form-select" required>
            <option value="">Select Student</option>
            ${students.map(s => `<option value="${s.id}">${Utils.escapeHtml(s.firstName + ' ' + s.lastName)} (${s.id})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Book <span class="required">*</span></label>
          <select name="bookId" class="form-select" required>
            <option value="">Select Book</option>
            ${books.map(b => `<option value="${b.id}">${Utils.escapeHtml(b.title)} (Available: ${b.available})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Borrow Date</label>
          <input type="date" name="borrowDate" class="form-input" value="${new Date().toISOString().split('T')[0]}">
        </div>
        <div class="form-group">
          <label class="form-label">Due Date</label>
          <input type="date" name="dueDate" class="form-input" value="${new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}">
        </div>
      </div>
    </form>
  `;

  const footer = `
    <button class="btn btn-secondary" onclick="UI.closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="recordLoan()">Record Loan</button>
  `;

  UI.showModal('Record Loan', body, footer);
}

function recordLoan() {
  const form = document.getElementById('record-loan-form');
  if (!form) return;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (!data.studentId || !data.bookId) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const loans = Storage.get(Storage.KEYS.LOANS, []);
  loans.push({
    id: Utils.generateLoanId(),
    ...data,
    returnDate: null,
    status: 'Borrowed'
  });

  const books = Storage.get(Storage.KEYS.BOOKS, []);
  const bookIndex = books.findIndex(b => b.id === data.bookId);
  if (bookIndex !== -1 && books[bookIndex].available > 0) {
    books[bookIndex].available--;
    Storage.set(Storage.KEYS.BOOKS, books);
  }

  Storage.set(Storage.KEYS.LOANS, loans);
  UI.closeModal();
  showToast('Loan recorded successfully.', 'success');
  renderLibrary();
}

function returnBook(loanId) {
  const loans = Storage.get(Storage.KEYS.LOANS, []);
  const index = loans.findIndex(l => l.id === loanId);
  if (index !== -1) {
    loans[index].returnDate = new Date().toISOString().split('T')[0];
    loans[index].status = 'Returned';
    Storage.set(Storage.KEYS.LOANS, loans);

    const books = Storage.get(Storage.KEYS.BOOKS, []);
    const bookIndex = books.findIndex(b => b.id === loans[index].bookId);
    if (bookIndex !== -1) {
      books[bookIndex].available++;
      Storage.set(Storage.KEYS.BOOKS, books);
    }

    showToast('Book returned successfully.', 'success');
    renderLibrary();
  }
}
