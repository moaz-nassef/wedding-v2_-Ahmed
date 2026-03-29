import { db } from './config.js';
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

let allRsvpData = [];
let filteredData = [];
let sortDirection = 1;

export function initAdmin() {
    const adminTrigger = document.getElementById('admin-trigger');
    const closeDashBtn = document.getElementById('close-dash-btn');
    const printBtn = document.getElementById('print-btn');
    const exportBtn = document.getElementById('export-btn');
    const searchInput = document.getElementById('search-input');
    const filterAttendance = document.getElementById('filter-attendance');
    const filterMessage = document.getElementById('filter-message');
    const adminDashboard = document.getElementById('admin-dashboard');

    if (adminTrigger) adminTrigger.addEventListener('click', openPasswordModal);
    
    if (closeDashBtn) {
        closeDashBtn.addEventListener('click', () => {
            adminDashboard.classList.add('hidden');
        });
    }

    if (printBtn) printBtn.addEventListener('click', () => window.print());

    if (exportBtn) exportBtn.addEventListener('click', exportToExcel);

    // Listeners for filters
    [searchInput, filterAttendance, filterMessage].forEach(el => {
        if (el) el.addEventListener('input', applyFilters);
    });

    // Sort listener
    document.querySelectorAll('.data-table th').forEach(th => {
        th.addEventListener('click', () => {
            const sortKey = th.getAttribute('data-sort');
            sortDirection *= -1;

            filteredData.sort((a, b) => {
                let valA = (a[sortKey] || "").toLowerCase();
                let valB = (b[sortKey] || "").toLowerCase();
                if (valA < valB) return -1 * sortDirection;
                if (valA > valB) return 1 * sortDirection;
                return 0;
            });

            renderTable(filteredData);
        });
    });

    initPasswordModal();
}

function applyFilters() {
    const term = document.getElementById('search-input').value.toLowerCase();
    const attendance = document.getElementById('filter-attendance').value;
    const message = document.getElementById('filter-message').value;

    filteredData = allRsvpData.filter(row => {
        // 1. Search Filter
        const matchesSearch = row.name.toLowerCase().includes(term) || 
                             row.message.toLowerCase().includes(term);
        
        // 2. Attendance Filter
        const matchesAttendance = attendance === 'all' || row.attendance_raw === attendance;

        // 3. Message Filter
        const hasMsg = row.message && row.message.trim() !== "" && row.message !== "N/A";
        const matchesMessage = message === 'all' || 
                               (message === 'with-msg' ? hasMsg : !hasMsg);

        return matchesSearch && matchesAttendance && matchesMessage;
    });

    renderTable(filteredData);
}

function exportToExcel() {
    if (filteredData.length === 0) {
        alert("No data to export!");
        return;
    }

    // Prepare data for SheetJS (clean headers and values)
    const excelRows = filteredData.map(row => ({
        "Guest Name": row.name,
        "Attendance": row.attendance_text,
        "Message": row.message,
        "Date Submitted": row.timestamp
    }));

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelRows);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "RSVPs");

    // Fix column widths
    const maxWidths = excelRows.reduce((acc, row) => {
        Object.keys(row).forEach((key, i) => {
            const val = String(row[key]);
            acc[i] = Math.max(acc[i] || 10, val.length + 2);
        });
        return acc;
    }, []);
    worksheet['!cols'] = maxWidths.map(w => ({ wch: w }));

    // Export file
    XLSX.writeFile(workbook, `Wedding_RSVPs_${new Date().toLocaleDateString()}.xlsx`);
}

function initPasswordModal() {
    const passwordModal = document.getElementById('password-modal');
    const pwInput = document.getElementById('pw-input');
    const pwConfirmBtn = document.getElementById('pw-confirm-btn');
    const pwCancelBtn = document.getElementById('pw-cancel-btn');

    if (!passwordModal) return;

    passwordModal.addEventListener('click', (e) => {
        if (e.target === passwordModal) closePasswordModal();
    });

    const modalBox = passwordModal.querySelector('.pw-modal-box');
    if (modalBox) modalBox.addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && passwordModal.style.display !== 'none') closePasswordModal();
    });

    if (pwCancelBtn) pwCancelBtn.addEventListener('click', closePasswordModal);
    if (pwConfirmBtn) pwConfirmBtn.addEventListener('click', handlePasswordSubmit);
    if (pwInput) {
        pwInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') handlePasswordSubmit();
        });
    }
}

function openPasswordModal() {
    const modal = document.getElementById('password-modal');
    const input = document.getElementById('pw-input');
    const error = document.getElementById('pw-error');
    if (!modal) return;
    input.value = '';
    error.style.display = 'none';
    modal.style.display = 'flex';
    setTimeout(() => input.focus(), 150);
}

function closePasswordModal() {
    const modal = document.getElementById('password-modal');
    if (modal) modal.style.display = 'none';
}

function handlePasswordSubmit() {
    const input = document.getElementById('pw-input');
    const error = document.getElementById('pw-error');
    const dashboard = document.getElementById('admin-dashboard');
    if (input.value.trim() === 'moaz-ahmed') {
        closePasswordModal();
        dashboard.classList.remove('hidden');
        fetchRsvps();
    } else {
        error.style.display = 'block';
        input.value = '';
        input.focus();
    }
}

async function fetchRsvps() {
    const tbody = document.getElementById('rsvp-tbody');
    tbody.innerHTML = "<tr><td colspan='4'>Loading data...</td></tr>";
    try {
        const q = query(collection(db, "rsvps"), orderBy("timestamp", "desc"));
        const snapshot = await getDocs(q);
        allRsvpData = [];
        snapshot.forEach(doc => {
            const data = doc.data();
            let dateStr = data.timestamp ? new Date(data.timestamp.toDate()).toLocaleString() : "N/A";
            
            const attRaw = data.attendance || "N/A";
            const attText = attRaw === 'accept' ? 'Going' : (attRaw === 'decline' ? 'Not Going' : attRaw);

            allRsvpData.push({
                name: data.name || "N/A",
                attendance_raw: attRaw,
                attendance_text: attText,
                message: data.message || "N/A",
                timestamp: dateStr
            });
        });
        filteredData = [...allRsvpData];
        renderTable(filteredData);
    } catch (err) {
        console.error(err);
        tbody.innerHTML = "<tr><td colspan='4'>Error loading data.</td></tr>";
    }
}

function renderTable(data) {
    const tbody = document.getElementById('rsvp-tbody');
    const total = document.getElementById('total-rsvps');
    total.innerText = data.length;
    tbody.innerHTML = data.map(row => `
        <tr>
            <td>${row.name}</td>
            <td>${row.attendance_text}</td>
            <td>${row.message}</td>
            <td>${row.timestamp}</td>
        </tr>
    `).join('');
}

