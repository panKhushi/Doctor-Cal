// Chart data
const chartData = [
    { month: 'Jan', value: 180 },
    { month: 'Feb', value: 300 },
    { month: 'Mar', value: 250 },
    { month: 'Apr', value: 400 },
    { month: 'May', value: 658 },
    { month: 'Jun', value: 380 },
    { month: 'Jul', value: 220 },
    { month: 'Aug', value: 320 },
    { month: 'Sep', value: 280 },
    { month: 'Oct', value: 180 },
    { month: 'Nov', value: 250 },
    { month: 'Dec', value: 200 }
];

// Patients data
const patientsData = [
    { id: 1, name: 'Lara Soft', gender: 'Female', date: '16 Jan, 2022', time: '10:00 am', status: 'pending', avatar: '👩‍🦰' },
    { id: 2, name: 'Lavender Kell', gender: 'Female', date: '16 Jan, 2022', time: '11:00 am', status: 'pending', avatar: '👩' },
    { id: 3, name: 'Mitchel Reub', gender: 'Male', date: '16 Jan, 2022', time: '1:00 pm', status: 'complete', avatar: '👨' },
    { id: 4, name: 'Jane Kennedy', gender: 'Female', date: '16 Jan, 2022', time: '2:00 pm', status: 'complete', avatar: '👩‍🦱' }
];

// Calendar state
let currentDate = new Date();
let selectedDate = 11;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeChart();
    initializePatientsTable();
    initializeCalendar();
    initializeEventListeners();
});

// Initialize chart
function initializeChart() {
    const chartContainer = document.getElementById('patientChart');
    if (!chartContainer) {
        console.error('Chart container not found');
        return;
    }
    
    const maxValue = Math.max(...chartData.map(item => item.value));
    
    chartContainer.innerHTML = '';
    
    chartData.forEach((item, index) => {
        const barContainer = document.createElement('div');
        barContainer.className = 'chart-bar-container';
        
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        const barHeight = Math.max(20, (item.value / maxValue) * 200);
        bar.style.height = `${barHeight}px`;
        
        // Highlight May (index 4)
        if (index === 4) {
            bar.classList.add('active');
        }
        
        const label = document.createElement('span');
        label.className = 'chart-bar-label';
        label.textContent = item.month;
        
        barContainer.appendChild(bar);
        barContainer.appendChild(label);
        chartContainer.appendChild(barContainer);
        
        // Add hover effect
        bar.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 4px 8px rgba(59, 130, 246, 0.3)';
        });
        
        bar.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        // Add click effect
        bar.addEventListener('click', function() {
            // Remove active class from all bars
            document.querySelectorAll('.chart-bar').forEach(b => b.classList.remove('active'));
            // Add active class to clicked bar
            this.classList.add('active');
        });
    });
    
    console.log('Chart initialized with', chartData.length, 'bars');
}

// Initialize patients table
function initializePatientsTable() {
    renderPatientsTable(patientsData);
}

function renderPatientsTable(patients) {
    const tbody = document.getElementById('patientsTableBody');
    tbody.innerHTML = '';
    
    patients.forEach(patient => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="patient-info">
                    <div class="patient-avatar">${patient.avatar}</div>
                    <span class="patient-name">${patient.name}</span>
                </div>
            </td>
            <td style="color: #64748b;">${patient.gender}</td>
            <td style="color: #64748b;">${patient.date}</td>
            <td style="color: #64748b;">${patient.time}</td>
            <td>
                <span class="status-badge ${patient.status}">
                    ${patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                </span>
            </td>
            <td>
                <button class="view-details">View Details</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Initialize calendar
function initializeCalendar() {
    updateCalendar();
}

function updateCalendar() {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    document.getElementById('currentMonth').textContent = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.style.height = '32px';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayButton = document.createElement('button');
        dayButton.className = 'calendar-day';
        dayButton.textContent = day;
        
        if (day === selectedDate) {
            dayButton.classList.add('selected');
        }
        
        if (day === 11) { // Today
            dayButton.classList.add('today');
        }
        
        dayButton.addEventListener('click', function() {
            selectedDate = day;
            updateCalendar();
        });
        
        calendarGrid.appendChild(dayButton);
    }
}

// Initialize event listeners
function initializeEventListeners() {
    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Patient search
    const patientSearch = document.getElementById('patientSearch');
    patientSearch.addEventListener('input', function() {
        filterPatients();
    });
    
    // Status filter
    const statusFilter = document.getElementById('statusFilter');
    statusFilter.addEventListener('change', function() {
        filterPatients();
    });
    
    // Add appointment button
    const addAppointmentBtn = document.getElementById('addAppointmentBtn');
    const appointmentForm = document.getElementById('appointmentForm');
    const cancelForm = document.getElementById('cancelForm');
    
    addAppointmentBtn.addEventListener('click', function() {
        this.style.display = 'none';
        appointmentForm.style.display = 'block';
    });
    
    cancelForm.addEventListener('click', function() {
        appointmentForm.style.display = 'none';
        addAppointmentBtn.style.display = 'flex';
        appointmentForm.reset();
    });
    
    // Appointment form submission
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const appointmentData = {
            patientName: formData.get('patientName') || this.querySelector('input[type="text"]').value,
            date: formData.get('date') || this.querySelector('input[type="date"]').value,
            time: formData.get('time') || this.querySelector('input[type="time"]').value,
            type: formData.get('type') || this.querySelector('select').value
        };
        
        console.log('New appointment:', appointmentData);
        
        // Reset form and hide it
        this.reset();
        this.style.display = 'none';
        addAppointmentBtn.style.display = 'flex';
        
        // Show success message (you can customize this)
        alert('Appointment added successfully!');
    });
    
    // Calendar navigation
    const prevMonth = document.getElementById('prevMonth');
    const nextMonth = document.getElementById('nextMonth');
    
    prevMonth.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        updateCalendar();
    });
    
    nextMonth.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        updateCalendar();
    });
}

// Filter patients function
function filterPatients() {
    const searchTerm = document.getElementById('patientSearch').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    
    const filteredPatients = patientsData.filter(patient => {
        const matchesSearch = patient.name.toLowerCase().includes(searchTerm);
        const matchesStatus = statusFilter === 'all' || patient.status === statusFilter;
        return matchesSearch && matchesStatus;
    });
    
    renderPatientsTable(filteredPatients);
}

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states for buttons
function addLoadingState(button, duration = 1000) {
    const originalText = button.innerHTML;
    button.innerHTML = '<span style="opacity: 0.6;">Loading...</span>';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, duration);
}

// Add click handlers for view details buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('view-details')) {
        addLoadingState(e.target);
        // You can add actual functionality here
        setTimeout(() => {
            console.log('View details clicked');
        }, 1000);
    }
});

// Add responsive behavior for mobile
function handleResize() {
    if (window.innerWidth <= 768) {
        // Mobile specific adjustments
        const sidebar = document.querySelector('.sidebar');
        const mainContainer = document.querySelector('.main-container');
        
        if (sidebar && mainContainer) {
            sidebar.style.width = '60px';
            mainContainer.style.marginLeft = '60px';
        }
    } else {
        // Desktop adjustments
        const sidebar = document.querySelector('.sidebar');
        const mainContainer = document.querySelector('.main-container');
        
        if (sidebar && mainContainer) {
            sidebar.style.width = '80px';
            mainContainer.style.marginLeft = '80px';
        }
    }
}

window.addEventListener('resize', handleResize);
handleResize(); // Call on initial load