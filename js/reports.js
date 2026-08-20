/* ============================================
   JUILLIARD ACADEMY - REPORTS.JS
   Reports Module
   ============================================ */

function renderReports() {
  const content = document.getElementById('page-content');
  if (!content) return;

  content.innerHTML = `
    <div class="page-header">
      <h1>Reports</h1>
      <p>Generate and export school reports.</p>
    </div>

    <div class="stats-grid">
      <div class="card" style="cursor: pointer;" onclick="generateReport('students')">
        <div class="card-body" style="text-align: center;">
          <div style="font-size: 40px; margin-bottom: 12px;">👨‍🎓</div>
          <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">Student List</h3>
          <p style="font-size: 13px; color: var(--ja-gray);">Export all student records</p>
        </div>
      </div>
      <div class="card" style="cursor: pointer;" onclick="generateReport('attendance')">
        <div class="card-body" style="text-align: center;">
          <div style="font-size: 40px; margin-bottom: 12px;">📋</div>
          <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">Attendance Report</h3>
          <p style="font-size: 13px; color: var(--ja-gray);">Attendance summary by class</p>
        </div>
      </div>
      <div class="card" style="cursor: pointer;" onclick="generateReport('results')">
        <div class="card-body" style="text-align: center;">
          <div style="font-size: 40px; margin-bottom: 12px;">📊</div>
          <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">Academic Performance</h3>
          <p style="font-size: 13px; color: var(--ja-gray);">Results and grade analysis</p>
        </div>
      </div>
      <div class="card" style="cursor: pointer;" onclick="generateReport('fees')">
        <div class="card-body" style="text-align: center;">
          <div style="font-size: 40px; margin-bottom: 12px;">💰</div>
          <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">Fee Collection</h3>
          <p style="font-size: 13px; color: var(--ja-gray);">Financial summary report</p>
        </div>
      </div>
      <div class="card" style="cursor: pointer;" onclick="generateReport('teachers')">
        <div class="card-body" style="text-align: center;">
          <div style="font-size: 40px; margin-bottom: 12px;">👩‍🏫</div>
          <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">Teacher Report</h3>
          <p style="font-size: 13px; color: var(--ja-gray);">Staff overview report</p>
        </div>
      </div>
      <div class="card" style="cursor: pointer;" onclick="generateReport('library')">
        <div class="card-body" style="text-align: center;">
          <div style="font-size: 40px; margin-bottom: 12px;">📖</div>
          <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">Library Report</h3>
          <p style="font-size: 13px; color: var(--ja-gray);">Books and loans summary</p>
        </div>
      </div>
    </div>

    <div class="card" style="margin-top: 24px;">
      <div class="card-header"><h3>Data Management</h3></div>
      <div class="card-body">
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="exportSystemData()">📦 Export System Data (JSON)</button>
          <button class="btn btn-secondary" onclick="document.getElementById('import-file').click()">📥 Import System Data</button>
          <input type="file" id="import-file" accept=".json" style="display: none;" onchange="importSystemData(event)">
          <button class="btn btn-secondary" onclick="exportData('students')">📊 Export Students CSV</button>
          <button class="btn btn-secondary" onclick="exportData('payments')">💳 Export Payments CSV</button>
        </div>
      </div>
    </div>
  `;
}

function generateReport(type) {
  showToast(`Generating ${type} report...`, 'info');

  setTimeout(() => {
    switch (type) {
      case 'students':
        exportData('students');
        break;
      case 'attendance':
        const attendance = Storage.get(Storage.KEYS.ATTENDANCE, []);
        const csv = [['Student ID', 'Class', 'Date', 'Status', 'Note']];
        attendance.forEach(a => {
          csv.push([a.studentId, a.classId, a.date, a.status, a.note || '']);
        });
        downloadCSV(csv, 'attendance_report.csv');
        showToast('Attendance report exported.', 'success');
        break;
      case 'results':
        const results = Storage.get(Storage.KEYS.RESULTS, []);
        const resCsv = [['Student ID', 'Subject', 'Class', 'CA', 'Exam', 'Total', 'Grade', 'Remark']];
        results.forEach(r => {
          resCsv.push([r.studentId, r.subjectId, r.classId, r.continuousAssessment, r.examination, r.total, r.grade, r.remark]);
        });
        downloadCSV(resCsv, 'results_report.csv');
        showToast('Results report exported.', 'success');
        break;
      case 'fees':
        const fees = Storage.get(Storage.KEYS.FEES, []);
        const payments = Storage.get(Storage.KEYS.PAYMENTS, []);
        const feeCsv = [['Student ID', 'Category', 'Amount', 'Status']];
        fees.forEach(f => {
          const paid = payments.filter(p => p.studentId === f.studentId).reduce((s, p) => s + p.amount, 0);
          const status = paid >= f.amount ? 'Paid' : 'Outstanding';
          feeCsv.push([f.studentId, f.category, f.amount, status]);
        });
        downloadCSV(feeCsv, 'fees_report.csv');
        showToast('Fee report exported.', 'success');
        break;
      default:
        showToast('Report generated.', 'success');
    }
  }, 500);
}

function downloadCSV(data, filename) {
  const csv = data.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportSystemData() {
  const data = Storage.exportAll();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `juilliard-academy-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('System data exported successfully.', 'success');
}

function importSystemData(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || typeof data !== 'object') {
        showToast('Invalid backup file.', 'error');
        return;
      }

      UI.showConfirm(
        'Import System Data?',
        'This will overwrite existing data with the imported data. This action cannot be undone.',
        () => {
          Storage.importAll(data);
          showToast('System data imported successfully. Refresh to see changes.', 'success');
        },
        'Import Data',
        true
      );
    } catch (err) {
      showToast('Invalid JSON file. Please select a valid backup.', 'error');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}
