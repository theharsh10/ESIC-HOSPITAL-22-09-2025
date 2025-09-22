// Hospital Dashboard JavaScript
const hospitalData = {
  "hospitalInfo": {
    "name": "Dhanwantari Hospital (ESIC Pune)",
    "totalBeds": 350,
    "totalStaff": 280,
    "departments": ["General Medicine", "Surgery", "Pediatrics", "Gynecology", "Orthopedics", "Cardiology", "Neurology", "ICU", "Emergency"]
  },
  "overview": {
    "totalOpdCheckIns": 1250,
    "newRegistrations": 180,
    "onlinePrescriptions": 950,
    "drugDispenses": 890,
    "emergencyCases": 65,
    "immunizations": 85,
    "ancWomen": 120,
    "pncWomen": 45,
    "monthlyFootfall": [980, 1100, 1250, 1180, 1350, 1200],
    "admissionsTrends": [45, 52, 38, 60, 48, 55],
    "dischargesTrends": [42, 48, 41, 58, 45, 50],
    "bedAvailability": {
      "Male Ward": {"total": 80, "occupied": 68, "available": 12},
      "Female Ward": {"total": 90, "occupied": 75, "available": 15}, 
      "Pediatric Ward": {"total": 30, "occupied": 20, "available": 10},
      "ICU": {"total": 25, "occupied": 18, "available": 7}
    }
  },
  "opdServices": {
    "checkInsBySpecialty": {
      "General Medicine": 320,
      "Surgery": 180,
      "Pediatrics": 150,
      "Gynecology": 200,
      "Orthopedics": 120,
      "Cardiology": 100,
      "Neurology": 80,
      "Emergency": 100
    },
    "newRegistrations": 180,
    "onlinePrescriptions": 950,
    "drugDispenses": 890,
    "emergencyCases": 65,
    "ancCheckups": 85,
    "pncCheckups": 35,
    "immunizations": 85,
    "trends": [280, 320, 350, 380, 400, 420, 450, 480, 500, 520, 550, 580]
  },
  "ipdServices": {
    "totalAdmitted": 275,
    "patientClassification": {
      "ESIC": 180,
      "PMJAY": 95
    },
    "admissionsByWard": {
      "Male Ward": 85,
      "Female Ward": 95,
      "Pediatric Ward": 25,
      "ICU": 25,
      "OT": 45
    },
    "bedAvailability": {
      "Male Ward": {"occupied": 68, "total": 80, "vacant": 12},
      "Female Ward": {"occupied": 75, "total": 90, "vacant": 15}, 
      "Pediatric Ward": {"occupied": 20, "total": 30, "vacant": 10},
      "ICU": {"occupied": 18, "total": 25, "vacant": 7}
    },
    "surgeryTypes": {
      "Major Surgery": 15,
      "Minor Surgery": 25,
      "C-Section": 12,
      "Family Planning": 8,
      "Orthopedic": 10,
      "Cardiac": 5
    },
    "deliveries": {
      "Normal": 18,
      "C-Section": 12
    },
    "admissionDischargeData": [45, 52, 38, 60, 48, 55, 50, 58]
  },
  "icuServices": {
    "totalAdmitted": 25,
    "patientClassification": {
      "ESIC": 15,
      "PMJAY": 10
    },
    "triageClassification": {
      "1. Blue (SOFA 0-6)": 8,
      "2. Red (SOFA 7-12)": 10,
      "3. Yellow (SOFA 13-18)": 5,
      "4. Green (SOFA >18)": 2
    },
    "bedOccupancyBar": {
      "Occupied": 18,
      "Available": 7
    },
    "outcomes": {
      "Discharged": 45,
      "Referred": 8,
      "Mortality": 3
    },
    "twoMonthWeeklyTrends": [20, 22, 18, 25, 23, 19, 25, 21]
  },
  "labServices": {
    "totalTests": 1250,
    "totalDispatched": 1180,
    "samplesData": {
      "General Medicine": {"collected": 180, "dispatched": 175},
      "Surgery": {"collected": 95, "dispatched": 90},
      "Pediatrics": {"collected": 65, "dispatched": 62},
      "Gynecology": {"collected": 85, "dispatched": 82},
      "ICU": {"collected": 120, "dispatched": 115},
      "Emergency": {"collected": 75, "dispatched": 70}
    },
    "positiveTestsData": {
      "TB": {"total": 250, "positive": 8},
      "Malaria": {"total": 180, "positive": 3},
      "Dengue": {"total": 150, "positive": 5},
      "Measles": {"total": 120, "positive": 1},
      "Rubella": {"total": 100, "positive": 1}
    }
  },
  "referralServices": {
    "totalReferrals": 63,
    "byFacilityType": {
      "Secondary Private": 25,
      "Tertiary Private (SST)": 18,
      "Government Hospital": 12,
      "ESIC Hospital": 8
    },
    "monthlyTrends": [50, 55, 48, 63, 58, 62]
  },
  "alerts": [
    {"type": "warning", "message": "ICU Bed Occupancy at 72% - Monitor closely", "priority": "medium", "department": "ICU"},
    {"type": "info", "message": "Laboratory samples pending dispatch: 70", "priority": "low", "department": "Lab"},
    {"type": "success", "message": "Emergency response time improved by 15%", "priority": "low", "department": "Emergency"},
    {"type": "danger", "message": "Dengue positive cases increased by 40%", "priority": "high", "department": "Lab"}
  ],
  "targets": {
    "opdFootfall": {"target": 1200, "achieved": 1250},
    "bedOccupancy": {"target": 80, "achieved": 78},
    "emergencyResponse": {"target": 10, "achieved": 8.5},
    "patientSatisfaction": {"target": 85, "achieved": 88}
  }
};

// Chart colors from design system
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

let charts = {};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing dashboard...');
    initializeDashboard();
    setupTabNavigation();
    setupFilters();
    startLiveClock();
    updateLastUpdated();
    createAllCharts();
    populateAlerts();
});

function initializeDashboard() {
    console.log('Dashboard initialized');
}

// Tab Navigation - Fixed
function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    console.log('Setting up tabs:', tabButtons.length, 'buttons,', tabContents.length, 'contents');

    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTab = button.getAttribute('data-tab');
            console.log('Tab clicked:', targetTab);
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
                console.log('Activated tab:', targetTab);
            } else {
                console.error('Target content not found:', targetTab);
            }
            
            // Trigger chart resize and recreation if needed
            setTimeout(() => {
                Object.values(charts).forEach(chart => {
                    if (chart && typeof chart.resize === 'function') {
                        chart.resize();
                    }
                });
                
                // Recreate charts for the active tab to ensure they display properly
                if (targetTab === 'opd') createOPDCharts();
                if (targetTab === 'ipd') createIPDCharts();
                if (targetTab === 'icu') createICUCharts();
                if (targetTab === 'lab') createLabCharts();
                if (targetTab === 'referral') createReferralCharts();
                if (targetTab === 'admin') createKPIChart();
            }, 100);
        });
    });
}

// Live Clock
function startLiveClock() {
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const clockElement = document.getElementById('liveClock');
        if (clockElement) {
            clockElement.textContent = timeString;
        }
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

function updateLastUpdated() {
    const now = new Date();
    const timeString = now.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    const lastUpdatedElement = document.getElementById('lastUpdated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = timeString;
    }
}

// Filter Functions - Fixed
function setupFilters() {
    // Set default dates
    const today = new Date();
    const oneMonthAgo = new Date(today);
    oneMonthAgo.setMonth(today.getMonth() - 1);
    
    const dateFromElement = document.getElementById('dateFrom');
    const dateToElement = document.getElementById('dateTo');
    
    if (dateFromElement) dateFromElement.value = oneMonthAgo.toISOString().split('T')[0];
    if (dateToElement) dateToElement.value = today.toISOString().split('T')[0];
}

function applyFilters() {
    const timePeriodElement = document.getElementById('timePeriod');
    const specializationElement = document.getElementById('specialization');
    const dateFromElement = document.getElementById('dateFrom');
    const dateToElement = document.getElementById('dateTo');
    const cityElement = document.getElementById('city');
    const hospitalTypeElement = document.getElementById('hospitalType');
    
    const timePeriod = timePeriodElement ? timePeriodElement.value : 'month';
    const specialization = specializationElement ? specializationElement.value : 'all';
    const dateFrom = dateFromElement ? dateFromElement.value : '';
    const dateTo = dateToElement ? dateToElement.value : '';
    const city = cityElement ? cityElement.value : 'pune';
    const hospitalType = hospitalTypeElement ? hospitalTypeElement.value : 'esic';
    
    console.log('Filters applied:', { timePeriod, specialization, dateFrom, dateTo, city, hospitalType });
    
    // Show loading state
    showLoadingState();
    
    // Simulate filtering delay
    setTimeout(() => {
        hideLoadingState();
        alert('Filters applied successfully! In a real application, this would update the dashboard data.');
        // In a real application, this would fetch new data based on filters
        updateChartsWithFilteredData();
    }, 1000);
}

function showLoadingState() {
    // Add loading indicators to charts
    document.querySelectorAll('.chart-container').forEach(container => {
        const existingLoader = container.querySelector('.chart-loader');
        if (!existingLoader) {
            const loader = document.createElement('div');
            loader.className = 'chart-loader';
            loader.innerHTML = 'Loading...';
            loader.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 10; background: rgba(255,255,255,0.9); padding: 10px; border-radius: 5px;';
            container.style.position = 'relative';
            container.appendChild(loader);
        }
    });
}

function hideLoadingState() {
    document.querySelectorAll('.chart-loader').forEach(loader => {
        loader.remove();
    });
}

function updateChartsWithFilteredData() {
    // In a real application, this would update charts with filtered data
    console.log('Charts updated with filtered data');
}

// Chart Creation Functions with improved interactivity
function createAllCharts() {
    createOverviewCharts();
    // Other charts will be created when tabs are clicked
}

function createOverviewCharts() {
    // Monthly Patient Footfall Trends
    const footfallCtx = document.getElementById('footfallTrendsChart');
    if (footfallCtx) {
        charts.footfall = new Chart(footfallCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Patient Footfall',
                    data: hospitalData.overview.monthlyFootfall,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        callbacks: {
                            label: function(context) {
                                return `${context.dataset.label}: ${context.formattedValue} patients`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Patients'
                        }
                    }
                }
            }
        });
    }

    // Admissions & Discharges Trends
    const admissionsCtx = document.getElementById('admissionsDischargesChart');
    if (admissionsCtx) {
        charts.admissionsDischarges = new Chart(admissionsCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                datasets: [{
                    label: 'Admissions',
                    data: hospitalData.overview.admissionsTrends,
                    borderColor: chartColors[2],
                    backgroundColor: chartColors[2] + '20',
                    fill: false,
                    tension: 0.4
                }, {
                    label: 'Discharges',
                    data: hospitalData.overview.dischargesTrends,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    fill: false,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Patients'
                        }
                    }
                }
            }
        });
    }

    // Bed Availability Bar Chart
    const bedAvailCtx = document.getElementById('bedAvailabilityChart');
    if (bedAvailCtx) {
        const wards = Object.keys(hospitalData.overview.bedAvailability);
        const occupiedData = wards.map(ward => hospitalData.overview.bedAvailability[ward].occupied);
        const availableData = wards.map(ward => hospitalData.overview.bedAvailability[ward].available);

        charts.bedAvailability = new Chart(bedAvailCtx, {
            type: 'bar',
            data: {
                labels: wards,
                datasets: [{
                    label: 'Occupied',
                    data: occupiedData,
                    backgroundColor: chartColors[2]
                }, {
                    label: 'Available',
                    data: availableData,
                    backgroundColor: chartColors[0]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        callbacks: {
                            afterBody: function(tooltipItems) {
                                const ward = tooltipItems[0].label;
                                const total = hospitalData.overview.bedAvailability[ward].total;
                                const occupied = hospitalData.overview.bedAvailability[ward].occupied;
                                const percentage = Math.round((occupied / total) * 100);
                                return [`Total Beds: ${total}`, `Occupancy: ${percentage}%`];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        stacked: true
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Beds'
                        }
                    }
                }
            }
        });
    }
}

function createOPDCharts() {
    // OPD Trends Line Chart
    const opdTrendsCtx = document.getElementById('opdTrendsChart');
    if (opdTrendsCtx && !charts.opdTrends) {
        charts.opdTrends = new Chart(opdTrendsCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'OPD Check-ins',
                    data: hospitalData.opdServices.trends,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        display: true
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Check-ins'
                        }
                    }
                }
            }
        });
    }

    // OPD Specialization Bar Chart
    const opdSpecCtx = document.getElementById('opdSpecializationChart');
    if (opdSpecCtx && !charts.opdSpecialization) {
        const specialties = Object.keys(hospitalData.opdServices.checkInsBySpecialty);
        const checkInsData = Object.values(hospitalData.opdServices.checkInsBySpecialty);

        charts.opdSpecialization = new Chart(opdSpecCtx, {
            type: 'bar',
            data: {
                labels: specialties,
                datasets: [{
                    label: 'Check-ins',
                    data: checkInsData,
                    backgroundColor: chartColors.slice(0, specialties.length)
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Check-ins'
                        }
                    }
                }
            }
        });
    }
}

function createIPDCharts() {
    // IPD Admissions by Ward
    const ipdAdmissionsCtx = document.getElementById('ipdAdmissionsChart');
    if (ipdAdmissionsCtx && !charts.ipdAdmissions) {
        const wards = Object.keys(hospitalData.ipdServices.admissionsByWard);
        const admissionsData = Object.values(hospitalData.ipdServices.admissionsByWard);

        charts.ipdAdmissions = new Chart(ipdAdmissionsCtx, {
            type: 'bar',
            data: {
                labels: wards,
                datasets: [{
                    label: 'Admissions',
                    data: admissionsData,
                    backgroundColor: chartColors.slice(0, wards.length)
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Admissions'
                        }
                    }
                }
            }
        });
    }

    // Surgery Types Bar Chart
    const surgeryCtx = document.getElementById('surgeryTypesChart');
    if (surgeryCtx && !charts.surgeryTypes) {
        const surgeryTypes = Object.keys(hospitalData.ipdServices.surgeryTypes);
        const surgeryData = Object.values(hospitalData.ipdServices.surgeryTypes);

        charts.surgeryTypes = new Chart(surgeryCtx, {
            type: 'bar',
            data: {
                labels: surgeryTypes,
                datasets: [{
                    label: 'Surgeries',
                    data: surgeryData,
                    backgroundColor: chartColors.slice(0, surgeryTypes.length)
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Surgeries'
                        }
                    }
                }
            }
        });
    }

    // IPD Bed Occupancy
    const ipdBedCtx = document.getElementById('ipdBedOccupancyChart');
    if (ipdBedCtx && !charts.ipdBedOccupancy) {
        const wards = Object.keys(hospitalData.ipdServices.bedAvailability);
        const occupiedData = wards.map(ward => hospitalData.ipdServices.bedAvailability[ward].occupied);
        const vacantData = wards.map(ward => hospitalData.ipdServices.bedAvailability[ward].vacant);

        charts.ipdBedOccupancy = new Chart(ipdBedCtx, {
            type: 'bar',
            data: {
                labels: wards,
                datasets: [{
                    label: 'Occupied',
                    data: occupiedData,
                    backgroundColor: chartColors[2]
                }, {
                    label: 'Vacant',
                    data: vacantData,
                    backgroundColor: chartColors[0]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    x: {
                        stacked: true
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Beds'
                        }
                    }
                }
            }
        });
    }

    // IPD Trends
    const ipdTrendsCtx = document.getElementById('ipdTrendsChart');
    if (ipdTrendsCtx && !charts.ipdTrends) {
        charts.ipdTrends = new Chart(ipdTrendsCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
                datasets: [{
                    label: 'Admissions & Discharges',
                    data: hospitalData.ipdServices.admissionDischargeData,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Patients'
                        }
                    }
                }
            }
        });
    }
}

function createICUCharts() {
    // ICU Bed Occupancy Bar Chart
    const icuBedCtx = document.getElementById('icuBedChart');
    if (icuBedCtx && !charts.icuBed) {
        charts.icuBed = new Chart(icuBedCtx, {
            type: 'bar',
            data: {
                labels: ['ICU Beds'],
                datasets: [{
                    label: 'Occupied',
                    data: [hospitalData.icuServices.bedOccupancyBar.Occupied],
                    backgroundColor: chartColors[2]
                }, {
                    label: 'Available',
                    data: [hospitalData.icuServices.bedOccupancyBar.Available],
                    backgroundColor: chartColors[0]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    x: {
                        stacked: true
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Beds'
                        }
                    }
                }
            }
        });
    }

    // ICU Outcomes
    const icuOutcomesCtx = document.getElementById('icuOutcomesChart');
    if (icuOutcomesCtx && !charts.icuOutcomes) {
        const outcomes = Object.keys(hospitalData.icuServices.outcomes);
        const outcomesData = Object.values(hospitalData.icuServices.outcomes);

        charts.icuOutcomes = new Chart(icuOutcomesCtx, {
            type: 'doughnut',
            data: {
                labels: outcomes,
                datasets: [{
                    data: outcomesData,
                    backgroundColor: chartColors.slice(0, outcomes.length)
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                }
            }
        });
    }

    // ICU Weekly Trends
    const icuTrendsCtx = document.getElementById('icuWeeklyTrendsChart');
    if (icuTrendsCtx && !charts.icuWeeklyTrends) {
        charts.icuWeeklyTrends = new Chart(icuTrendsCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
                datasets: [{
                    label: 'ICU Cases',
                    data: hospitalData.icuServices.twoMonthWeeklyTrends,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Cases'
                        }
                    }
                }
            }
        });
    }
}

function createLabCharts() {
    // Lab Samples Chart
    const labSamplesCtx = document.getElementById('labSamplesChart');
    if (labSamplesCtx && !charts.labSamples) {
        const specialties = Object.keys(hospitalData.labServices.samplesData);
        const collectedData = specialties.map(spec => hospitalData.labServices.samplesData[spec].collected);
        const dispatchedData = specialties.map(spec => hospitalData.labServices.samplesData[spec].dispatched);

        charts.labSamples = new Chart(labSamplesCtx, {
            type: 'bar',
            data: {
                labels: specialties,
                datasets: [{
                    label: 'Collected',
                    data: collectedData,
                    backgroundColor: chartColors[0]
                }, {
                    label: 'Dispatched',
                    data: dispatchedData,
                    backgroundColor: chartColors[1]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Samples'
                        }
                    }
                }
            }
        });
    }

    // Lab Positive Cases Chart
    const labPositiveCtx = document.getElementById('labPositiveCasesChart');
    if (labPositiveCtx && !charts.labPositiveCases) {
        const diseases = Object.keys(hospitalData.labServices.positiveTestsData);
        const totalTests = diseases.map(disease => hospitalData.labServices.positiveTestsData[disease].total);
        const positiveCases = diseases.map(disease => hospitalData.labServices.positiveTestsData[disease].positive);

        charts.labPositiveCases = new Chart(labPositiveCtx, {
            type: 'bar',
            data: {
                labels: diseases,
                datasets: [{
                    label: 'Total Tests',
                    data: totalTests,
                    backgroundColor: chartColors[3]
                }, {
                    label: 'Positive Cases',
                    data: positiveCases,
                    backgroundColor: chartColors[2]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        callbacks: {
                            afterBody: function(tooltipItems) {
                                const disease = tooltipItems[0].label;
                                const total = hospitalData.labServices.positiveTestsData[disease].total;
                                const positive = hospitalData.labServices.positiveTestsData[disease].positive;
                                const percentage = ((positive / total) * 100).toFixed(1);
                                return [`Positivity Rate: ${percentage}%`];
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Tests'
                        }
                    }
                }
            }
        });
    }
}

function createReferralCharts() {
    // Referral Facility Types
    const referralFacilityCtx = document.getElementById('referralFacilityChart');
    if (referralFacilityCtx && !charts.referralFacility) {
        const facilities = Object.keys(hospitalData.referralServices.byFacilityType);
        const referralData = Object.values(hospitalData.referralServices.byFacilityType);

        charts.referralFacility = new Chart(referralFacilityCtx, {
            type: 'bar',
            data: {
                labels: facilities,
                datasets: [{
                    label: 'Referrals',
                    data: referralData,
                    backgroundColor: chartColors.slice(0, facilities.length)
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Referrals'
                        }
                    }
                }
            }
        });
    }

    // Referral Trends
    const referralTrendsCtx = document.getElementById('referralTrendsChart');
    if (referralTrendsCtx && !charts.referralTrends) {
        charts.referralTrends = new Chart(referralTrendsCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Monthly Referrals',
                    data: hospitalData.referralServices.monthlyTrends,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Referrals'
                        }
                    }
                }
            }
        });
    }
}

function createKPIChart() {
    const kpiCtx = document.getElementById('kpiChart');
    if (kpiCtx && !charts.kpi) {
        const kpis = Object.keys(hospitalData.targets);
        const targetData = kpis.map(kpi => hospitalData.targets[kpi].target);
        const achievedData = kpis.map(kpi => hospitalData.targets[kpi].achieved);

        charts.kpi = new Chart(kpiCtx, {
            type: 'bar',
            data: {
                labels: kpis.map(kpi => kpi.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())),
                datasets: [{
                    label: 'Target',
                    data: targetData,
                    backgroundColor: chartColors[3]
                }, {
                    label: 'Achieved',
                    data: achievedData,
                    backgroundColor: chartColors[0]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Values'
                        }
                    }
                }
            }
        });
    }
}

function populateAlerts() {
    const alertsList = document.getElementById('alertsList');
    if (!alertsList) return;

    alertsList.innerHTML = '';
    
    hospitalData.alerts.forEach(alert => {
        const alertItem = document.createElement('div');
        alertItem.className = `alert-item ${alert.type}`;
        
        alertItem.innerHTML = `
            <div class="alert-content">
                <div class="alert-message">${alert.message}</div>
                <div class="alert-department">Department: ${alert.department}</div>
            </div>
            <div class="alert-priority ${alert.priority}">${alert.priority}</div>
        `;
        
        alertsList.appendChild(alertItem);
    });
}

// Export Functions
function exportData() {
    const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
    const filename = `${activeTab}_data_${new Date().toISOString().split('T')[0]}.json`;
    const data = hospitalData[activeTab + 'Services'] || hospitalData[activeTab] || hospitalData;
    downloadFile(filename, JSON.stringify(data, null, 2));
}

function exportToCSV() {
    const csvData = convertToCSV(hospitalData);
    const filename = `hospital_dashboard_data_${new Date().toISOString().split('T')[0]}.csv`;
    downloadFile(filename, csvData);
}

function exportToExcel() {
    alert('Excel export functionality would be implemented with a library like SheetJS. For now, please use CSV export.');
}

function exportToPDF() {
    alert('Generating PDF report...');
    setTimeout(() => {
        window.print();
    }, 500);
}

function convertToCSV(data) {
    // Simple CSV conversion for demo
    let csv = 'Metric,Value\n';
    
    function flattenObject(obj, prefix = '') {
        Object.keys(obj).forEach(key => {
            const value = obj[key];
            const newKey = prefix ? `${prefix}_${key}` : key;
            
            if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                flattenObject(value, newKey);
            } else {
                csv += `${newKey},"${Array.isArray(value) ? value.join(';') : value}"\n`;
            }
        });
    }
    
    flattenObject(data);
    return csv;
}

function downloadFile(filename, content) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    // Show confirmation
    setTimeout(() => {
        alert(`File "${filename}" has been downloaded successfully!`);
    }, 100);
}

// Responsive chart resize
window.addEventListener('resize', function() {
    Object.values(charts).forEach(chart => {
        if (chart && typeof chart.resize === 'function') {
            chart.resize();
        }
    });
});

console.log('Hospital Dashboard loaded successfully');