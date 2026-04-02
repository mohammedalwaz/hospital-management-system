const API_URL = '/api';

const state = {
    patients: [],
    doctors: [],
    appointments: [],
    bills: [],
    records: [],
    lookups: { patients: [], doctors: [], appointments: [] }
};

const config = {
    patients: {
        key: 'patients',
        endpoint: 'patients',
        searchFields: ['id', 'fullName', 'email', 'phone'],
        formId: 'patientsForm',
        errorId: 'patientsError',
        searchId: 'patientsSearch',
        tbodyId: 'patientsTableBody',
        emptyId: 'patientsEmpty',
        editFieldId: 'patientEditingId',
        resetId: 'patientsResetBtn',
        submitLabelId: 'patientsSubmitLabel',
        buildPayload: () => ({
            id: document.getElementById('patientId').value.trim(),
            fullName: document.getElementById('patientName').value.trim(),
            age: Number(document.getElementById('patientAge').value),
            gender: document.getElementById('patientGender').value,
            bloodGroup: document.getElementById('patientBloodGroup').value,
            phone: document.getElementById('patientPhone').value.trim(),
            email: document.getElementById('patientEmail').value.trim(),
            address: document.getElementById('patientAddress').value.trim(),
            emergencyContact: document.getElementById('patientEmergencyContact').value.trim()
        }),
        fillForm: (item) => {
            document.getElementById('patientId').value = item.id;
            document.getElementById('patientName').value = item.fullName;
            document.getElementById('patientAge').value = item.age;
            document.getElementById('patientGender').value = item.gender;
            document.getElementById('patientBloodGroup').value = item.bloodGroup;
            document.getElementById('patientPhone').value = item.phone;
            document.getElementById('patientEmail').value = item.email;
            document.getElementById('patientAddress').value = item.address;
            document.getElementById('patientEmergencyContact').value = item.emergencyContact;
        },
        renderRow: (item) => `
            <tr>
                <td>${item.id}</td>
                <td>${item.fullName}</td>
                <td>${item.age}</td>
                <td>${item.gender}</td>
                <td>${item.phone}</td>
                <td>${item.email}</td>
                <td><div class="form-actions"><button class="btn btn-small btn-light" onclick="startEdit('patients', '${item.id}')">Edit</button><button class="btn btn-small btn-danger" onclick="deleteEntity('patients', '${item.id}')">Delete</button></div></td>
            </tr>
        `
    },
    doctors: {
        key: 'doctors',
        endpoint: 'doctors',
        searchFields: ['id', 'fullName', 'specialization', 'department'],
        formId: 'doctorsForm',
        errorId: 'doctorsError',
        searchId: 'doctorsSearch',
        tbodyId: 'doctorsTableBody',
        emptyId: 'doctorsEmpty',
        editFieldId: 'doctorEditingId',
        resetId: 'doctorsResetBtn',
        submitLabelId: 'doctorsSubmitLabel',
        buildPayload: () => ({
            id: document.getElementById('doctorId').value.trim(),
            fullName: document.getElementById('doctorName').value.trim(),
            specialization: document.getElementById('doctorSpecialization').value.trim(),
            department: document.getElementById('doctorDepartment').value.trim(),
            phone: document.getElementById('doctorPhone').value.trim(),
            email: document.getElementById('doctorEmail').value.trim(),
            availability: document.getElementById('doctorAvailability').value.trim()
        }),
        fillForm: (item) => {
            document.getElementById('doctorId').value = item.id;
            document.getElementById('doctorName').value = item.fullName;
            document.getElementById('doctorSpecialization').value = item.specialization;
            document.getElementById('doctorDepartment').value = item.department;
            document.getElementById('doctorPhone').value = item.phone;
            document.getElementById('doctorEmail').value = item.email;
            document.getElementById('doctorAvailability').value = item.availability;
        },
        renderRow: (item) => `
            <tr>
                <td>${item.id}</td>
                <td>${item.fullName}</td>
                <td>${item.specialization}</td>
                <td>${item.department}</td>
                <td>${item.phone}</td>
                <td>${item.availability}</td>
                <td><div class="form-actions"><button class="btn btn-small btn-light" onclick="startEdit('doctors', '${item.id}')">Edit</button><button class="btn btn-small btn-danger" onclick="deleteEntity('doctors', '${item.id}')">Delete</button></div></td>
            </tr>
        `
    },
    appointments: {
        key: 'appointments',
        endpoint: 'appointments',
        searchFields: ['id', 'patientName', 'doctorName', 'department', 'status'],
        formId: 'appointmentsForm',
        errorId: 'appointmentsError',
        searchId: 'appointmentsSearch',
        tbodyId: 'appointmentsTableBody',
        emptyId: 'appointmentsEmpty',
        editFieldId: 'appointmentEditingId',
        resetId: 'appointmentsResetBtn',
        submitLabelId: 'appointmentsSubmitLabel',
        buildPayload: () => ({
            id: document.getElementById('appointmentId').value.trim(),
            patientId: document.getElementById('appointmentPatient').value,
            doctorId: document.getElementById('appointmentDoctor').value,
            department: document.getElementById('appointmentDepartment').value.trim(),
            appointmentDate: document.getElementById('appointmentDate').value,
            appointmentTime: document.getElementById('appointmentTime').value,
            status: document.getElementById('appointmentStatus').value,
            reason: document.getElementById('appointmentReason').value.trim()
        }),
        fillForm: (item) => {
            document.getElementById('appointmentId').value = item.id;
            document.getElementById('appointmentPatient').value = item.patientId;
            document.getElementById('appointmentDoctor').value = item.doctorId;
            document.getElementById('appointmentDepartment').value = item.department;
            document.getElementById('appointmentDate').value = item.appointmentDate;
            document.getElementById('appointmentTime').value = item.appointmentTime;
            document.getElementById('appointmentStatus').value = item.status;
            document.getElementById('appointmentReason').value = item.reason;
        },
        renderRow: (item) => `
            <tr>
                <td>${item.id}</td>
                <td>${item.patientName}</td>
                <td>${item.doctorName}</td>
                <td>${item.department}</td>
                <td>${item.appointmentDate} ${item.appointmentTime}</td>
                <td><span class="tag ${statusClass(item.status)}">${item.status}</span></td>
                <td><div class="form-actions"><button class="btn btn-small btn-light" onclick="startEdit('appointments', '${item.id}')">Edit</button><button class="btn btn-small btn-danger" onclick="deleteEntity('appointments', '${item.id}')">Delete</button></div></td>
            </tr>
        `
    },
    bills: {
        key: 'bills',
        endpoint: 'bills',
        searchFields: ['id', 'patientName', 'status', 'paymentMethod'],
        formId: 'billingForm',
        errorId: 'billingError',
        searchId: 'billingSearch',
        tbodyId: 'billingTableBody',
        emptyId: 'billingEmpty',
        editFieldId: 'billEditingId',
        resetId: 'billingResetBtn',
        submitLabelId: 'billingSubmitLabel',
        buildPayload: () => ({
            id: document.getElementById('billId').value.trim(),
            patientId: document.getElementById('billPatient').value,
            appointmentId: document.getElementById('billAppointment').value,
            amount: Number(document.getElementById('billAmount').value),
            status: document.getElementById('billStatus').value,
            paymentMethod: document.getElementById('billPaymentMethod').value,
            issuedDate: document.getElementById('billIssuedDate').value,
            notes: document.getElementById('billNotes').value.trim()
        }),
        fillForm: (item) => {
            document.getElementById('billId').value = item.id;
            document.getElementById('billPatient').value = item.patientId;
            document.getElementById('billAppointment').value = item.appointmentId || '';
            document.getElementById('billAmount').value = item.amount;
            document.getElementById('billStatus').value = item.status;
            document.getElementById('billPaymentMethod').value = item.paymentMethod;
            document.getElementById('billIssuedDate').value = item.issuedDate;
            document.getElementById('billNotes').value = item.notes || '';
        },
        renderRow: (item) => `
            <tr>
                <td>${item.id}</td>
                <td>${item.patientName}</td>
                <td>${item.appointmentId || '-'}</td>
                <td>Rs ${Number(item.amount).toLocaleString()}</td>
                <td><span class="tag ${statusClass(item.status)}">${item.status}</span></td>
                <td>${item.paymentMethod}</td>
                <td><div class="form-actions"><button class="btn btn-small btn-light" onclick="startEdit('bills', '${item.id}')">Edit</button><button class="btn btn-small btn-danger" onclick="deleteEntity('bills', '${item.id}')">Delete</button></div></td>
            </tr>
        `
    },
    records: {
        key: 'records',
        endpoint: 'records',
        searchFields: ['id', 'patientName', 'doctorName', 'diagnosis'],
        formId: 'recordsForm',
        errorId: 'recordsError',
        searchId: 'recordsSearch',
        tbodyId: 'recordsTableBody',
        emptyId: 'recordsEmpty',
        editFieldId: 'recordEditingId',
        resetId: 'recordsResetBtn',
        submitLabelId: 'recordsSubmitLabel',
        buildPayload: () => ({
            id: document.getElementById('recordId').value.trim(),
            patientId: document.getElementById('recordPatient').value,
            doctorId: document.getElementById('recordDoctor').value,
            visitDate: document.getElementById('recordVisitDate').value,
            diagnosis: document.getElementById('recordDiagnosis').value.trim(),
            prescription: document.getElementById('recordPrescription').value.trim(),
            notes: document.getElementById('recordNotes').value.trim()
        }),
        fillForm: (item) => {
            document.getElementById('recordId').value = item.id;
            document.getElementById('recordPatient').value = item.patientId;
            document.getElementById('recordDoctor').value = item.doctorId;
            document.getElementById('recordVisitDate').value = item.visitDate;
            document.getElementById('recordDiagnosis').value = item.diagnosis;
            document.getElementById('recordPrescription').value = item.prescription;
            document.getElementById('recordNotes').value = item.notes;
        },
        renderRow: (item) => `
            <tr>
                <td>${item.id}</td>
                <td>${item.patientName}</td>
                <td>${item.doctorName}</td>
                <td>${item.visitDate}</td>
                <td>${item.diagnosis}</td>
                <td>${item.prescription}</td>
                <td><div class="form-actions"><button class="btn btn-small btn-light" onclick="startEdit('records', '${item.id}')">Edit</button><button class="btn btn-small btn-danger" onclick="deleteEntity('records', '${item.id}')">Delete</button></div></td>
            </tr>
        `
    }
};

function checkAuth() {
    const page = document.body.dataset.page;
    const isLoginPage = page === 'login';
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    if (!isLoggedIn && !isLoginPage) {
        window.location.href = 'index.html';
    } else if (isLoggedIn && isLoginPage) {
        window.location.href = 'dashboard.html';
    }
}

function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-links a').forEach((link) => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

function attachLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (!logoutBtn) {
        return;
    }

    logoutBtn.addEventListener('click', (event) => {
        event.preventDefault();
        localStorage.removeItem('isLoggedIn');
        window.location.href = 'index.html';
    });
}

async function request(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.error || data.message || 'Request failed');
    }

    return data;
}

function statusClass(status) {
    if (status === 'Pending' || status === 'Scheduled') {
        return 'warning';
    }

    if (status === 'Cancelled' || status === 'Overdue') {
        return 'danger';
    }

    return '';
}

async function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) {
        return;
    }

    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const errorDiv = document.getElementById('loginError');
        errorDiv.textContent = '';

        try {
            await request(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: document.getElementById('username').value.trim(),
                    password: document.getElementById('password').value.trim()
                })
            });

            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'dashboard.html';
        } catch (error) {
            errorDiv.textContent = error.message;
        }
    });
}

async function loadLookups() {
    state.lookups = await request(`${API_URL}/lookups`);
}

function populateSelect(selectId, items, placeholder, valueKey = 'id', labelBuilder = (item) => item.name) {
    const select = document.getElementById(selectId);
    if (!select) {
        return;
    }

    const currentValue = select.value;
    select.innerHTML = `<option value="">${placeholder}</option>`;

    items.forEach((item) => {
        const option = document.createElement('option');
        option.value = item[valueKey];
        option.textContent = labelBuilder(item);
        select.appendChild(option);
    });

    if (currentValue) {
        select.value = currentValue;
    }
}

function hydrateLookupFields() {
    populateSelect('appointmentPatient', state.lookups.patients, 'Select patient', 'id', (item) => `${item.id} - ${item.name}`);
    populateSelect('billPatient', state.lookups.patients, 'Select patient', 'id', (item) => `${item.id} - ${item.name}`);
    populateSelect('recordPatient', state.lookups.patients, 'Select patient', 'id', (item) => `${item.id} - ${item.name}`);
    populateSelect('appointmentDoctor', state.lookups.doctors, 'Select doctor', 'id', (item) => `${item.id} - ${item.name}`);
    populateSelect('recordDoctor', state.lookups.doctors, 'Select doctor', 'id', (item) => `${item.id} - ${item.name}`);
    populateSelect('billAppointment', state.lookups.appointments, 'Select appointment (optional)', 'id', (item) => item.id);
}

function syncAppointmentDepartment() {
    const doctorSelect = document.getElementById('appointmentDoctor');
    const departmentInput = document.getElementById('appointmentDepartment');

    if (!doctorSelect || !departmentInput) {
        return;
    }

    doctorSelect.addEventListener('change', () => {
        const doctor = state.lookups.doctors.find((item) => item.id === doctorSelect.value);
        departmentInput.value = doctor ? doctor.department : '';
    });
}

async function loadDashboard() {
    if (document.body.dataset.page !== 'dashboard') {
        return;
    }

    const data = await request(`${API_URL}/dashboard`);
    document.getElementById('patientsCount').textContent = data.stats.patients;
    document.getElementById('doctorsCount').textContent = data.stats.doctors;
    document.getElementById('appointmentsCount').textContent = data.stats.appointments;
    document.getElementById('revenueCount').textContent = `Rs ${Number(data.stats.totalRevenue).toLocaleString()}`;
    document.getElementById('pendingBillsCount').textContent = data.stats.pendingBills;

    const body = document.getElementById('upcomingAppointmentsBody');
    const empty = document.getElementById('dashboardNoData');
    body.innerHTML = '';

    if (!data.upcomingAppointments.length) {
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';
    data.upcomingAppointments.forEach((appointment) => {
        body.innerHTML += `
            <tr>
                <td>${appointment.id}</td>
                <td>${appointment.patientName}</td>
                <td>${appointment.doctorName}</td>
                <td>${appointment.appointmentDate} ${appointment.appointmentTime}</td>
                <td><span class="tag ${statusClass(appointment.status)}">${appointment.status}</span></td>
            </tr>
        `;
    });
}

function renderTable(section, items) {
    const sectionConfig = config[section];
    const body = document.getElementById(sectionConfig.tbodyId);
    const empty = document.getElementById(sectionConfig.emptyId);

    if (!body || !empty) {
        return;
    }

    body.innerHTML = items.map(sectionConfig.renderRow).join('');
    empty.style.display = items.length ? 'none' : 'block';
}

async function fetchSection(section) {
    const sectionConfig = config[section];
    const result = await request(`${API_URL}/${sectionConfig.endpoint}`);
    state[sectionConfig.key] = result;
    renderTable(section, result);
}

function filterSection(section, searchTerm) {
    const sectionConfig = config[section];
    const filteredItems = state[sectionConfig.key].filter((item) =>
        sectionConfig.searchFields.some((field) =>
            String(item[field] || '').toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    renderTable(section, filteredItems);
}

function resetEditor(section) {
    const sectionConfig = config[section];
    const form = document.getElementById(sectionConfig.formId);
    const idField = form.querySelector('input[type="text"]');

    form.reset();
    document.getElementById(sectionConfig.editFieldId).value = '';
    document.getElementById(sectionConfig.submitLabelId).textContent = 'Save';
    document.getElementById(sectionConfig.errorId).textContent = '';

    if (idField) {
        idField.readOnly = false;
    }

    hydrateLookupFields();
}

async function submitSection(section, event) {
    event.preventDefault();
    const sectionConfig = config[section];
    const editId = document.getElementById(sectionConfig.editFieldId).value;
    const error = document.getElementById(sectionConfig.errorId);
    const payload = sectionConfig.buildPayload();
    const method = editId ? 'PUT' : 'POST';
    const url = editId
        ? `${API_URL}/${sectionConfig.endpoint}/${editId}`
        : `${API_URL}/${sectionConfig.endpoint}`;

    error.textContent = '';

    try {
        await request(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        resetEditor(section);
        await refreshSection(section);
    } catch (fetchError) {
        error.textContent = fetchError.message;
    }
}

async function refreshSection(section) {
    await Promise.all([fetchSection(section), loadLookups()]);
    hydrateLookupFields();
}

function initSection(section) {
    const sectionConfig = config[section];
    const form = document.getElementById(sectionConfig.formId);
    if (!form) {
        return;
    }

    form.addEventListener('submit', (event) => submitSection(section, event));
    document.getElementById(sectionConfig.searchId).addEventListener('input', (event) => {
        filterSection(section, event.target.value);
    });
    document.getElementById(sectionConfig.resetId).addEventListener('click', () => resetEditor(section));
}

window.startEdit = function startEdit(section, id) {
    const sectionConfig = config[section];
    const record = state[sectionConfig.key].find((item) => item.id === id);
    const form = document.getElementById(sectionConfig.formId);
    const idField = form.querySelector('input[type="text"]');

    if (!record) {
        return;
    }

    sectionConfig.fillForm(record);
    document.getElementById(sectionConfig.editFieldId).value = id;
    document.getElementById(sectionConfig.submitLabelId).textContent = 'Update';

    if (idField) {
        idField.readOnly = true;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.deleteEntity = async function deleteEntity(section, id) {
    const sectionConfig = config[section];

    if (!window.confirm(`Delete this ${section.slice(0, -1)} record?`)) {
        return;
    }

    try {
        await request(`${API_URL}/${sectionConfig.endpoint}/${id}`, { method: 'DELETE' });
        resetEditor(section);
        await refreshSection(section);
    } catch (error) {
        alert(error.message);
    }
};

async function boot() {
    checkAuth();
    setActiveNav();
    attachLogout();

    if (document.body.dataset.page === 'login') {
        initLoginPage();
        return;
    }

    await loadLookups();
    hydrateLookupFields();
    syncAppointmentDepartment();

    ['patients', 'doctors', 'appointments', 'bills', 'records'].forEach(initSection);

    await Promise.all(
        ['patients', 'doctors', 'appointments', 'bills', 'records'].map((section) =>
            fetchSection(section).catch(() => {})
        )
    );

    await loadDashboard();
}

document.addEventListener('DOMContentLoaded', () => {
    boot().catch((error) => console.error(error));
});
