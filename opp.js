// --- CONFIGURATION ---
const BASE_CURRENCY = 'USD'; // Your company's primary currency
const KEY_CURRENCIES = ['EUR', 'GBP', 'JPY', 'CAD']; // Currencies to display on the summary cards/table
const START_DATE = new Date('2025-01-01');

// --- UTILITY FUNCTIONS ---

/**
 * Calculates the tracking day number from 2025-01-01.
 * @param {Date} date 
 * @returns {number} The tracking day (e.g., Jan 1 = 1, Jan 2 = 2)
 */
function getTrackingDay(date) {
    const diffTime = Math.abs(date - START_DATE);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays + 1; // Start with Day #1
}

// --- CORE FUNCTIONS ---

/**
 * 1. Fetches historical data from an API (Conceptual: replace with your actual API call)
 * @param {Date} date - The date to fetch rates for (YYYY-MM-DD)
 */
async function fetchHistoricalData() {
    // 
    // REAL IMPLEMENTATION: You would call a service like OpenExchangeRates, Fixer, or a custom backend here.
    // 
    console.log("Fetching historical rates...");
    
    // *** Mock Data for Demo ***
    const mockData = {
        '2025-01-01': { 'EUR': 0.9145, 'GBP': 0.7850, 'JPY': 144.52, 'CAD': 1.3320 },
        '2025-01-02': { 'EUR': 0.9160, 'GBP': 0.7845, 'JPY': 144.65, 'CAD': 1.3335 },
        // ... hundreds of days of data ...
        '2025-12-05': { 'EUR': 0.9200, 'GBP': 0.7890, 'JPY': 145.00, 'CAD': 1.3350 }, // Today's Rate
    };

    renderHistoryTable(mockData);
    updateSummaryCards(mockData[new Date().toISOString().slice(0, 10)]); // Use today's rate for summary
    
    document.getElementById('last-updated').textContent = new Date().toLocaleTimeString();
}

/**
 * 2. Renders the main historical table
 * @param {Object} historyData - Data keyed by date
 */
function renderHistoryTable(historyData) {
    const tbody = document.querySelector('#history-table tbody');
    tbody.innerHTML = ''; // Clear existing rows

    const sortedDates = Object.keys(historyData).sort();

    sortedDates.forEach(dateString => {
        const rates = historyData[dateString];
        const date = new Date(dateString);
        const trackingDay = getTrackingDay(date);

        const row = tbody.insertRow();
        row.insertCell().textContent = `#${trackingDay}`;
        row.insertCell().textContent = dateString;
        
        KEY_CURRENCIES.forEach(currency => {
            row.insertCell().textContent = (rates[currency] || 'N/A').toFixed(4);
        });
        
        // Add more cells for other currencies if needed
    });
}

/**
 * 3. Updates the smaller summary cards with today's key rates
 * @param {Object} todayRates - Today's exchange rates
 */
function updateSummaryCards(todayRates) {
    const summaryContainer = document.getElementById('summary-cards');
    summaryContainer.innerHTML = ''; 

    KEY_CURRENCIES.forEach(currency => {
        const rate = todayRates[currency] ? todayRates[currency].toFixed(4) : 'N/A';
        const cardHtml = `
            <div class="currency-card">
                <h3>1 ${BASE_CURRENCY} to ${currency}</h3>
                <div class="card-rate">${rate}</div>
            </div>
        `;
        summaryContainer.insertAdjacentHTML('beforeend', cardHtml);
    });
}

/**
 * 4. Handles the sales person's rate lookup
 */
function handleLookup() {
    // In a real app, you would fetch the rate for the specific 'sales-date'
    // For this example, we'll use a mocked lookup:
    const salesDate = document.getElementById('sales-date').value;
    const targetCurrency = document.getElementById('target-currency').value;
    
    // *** Mock Lookup ***
    const mockRates = {
        '2025-01-01': { 'EUR': 0.9145, 'GBP': 0.7850 },
        // ...
        '2025-03-15': { 'EUR': 0.9250, 'GBP': 0.7910 }
    };

    const rate = mockRates[salesDate] ? mockRates[salesDate][targetCurrency] : null;

    document.getElementById('result-date').textContent = salesDate;
    document.getElementById('result-currency').textContent = targetCurrency;
    document.getElementById('rate-value').textContent = rate ? rate.toFixed(4) : 'Rate Not Found';
}


// --- INITIALIZATION ---

document.addEventListener('DOMContentLoaded', () => {
    // Initial data load and set up for auto-update
    fetchHistoricalData(); 
    
    // Set up a recurring update (e.g., every 30 minutes, or once a day for historical data)
    // setInterval(fetchHistoricalData, 1800000); // 30 minutes

    // Event listener for the sales lookup button
    document.getElementById('lookup-btn').addEventListener('click', handleLookup);
    
    // Populate the currency dropdown (simplified)
    const select = document.getElementById('target-currency');
    KEY_CURRENCIES.forEach(currency => {
        if (currency !== 'EUR') { // EUR is already in the HTML
            select.add(new Option(`${currency} - ${currency} Name`, currency));
        }
    });

    // Set the max date on the input to today
    document.getElementById('sales-date').setAttribute('max', new Date().toISOString().slice(0, 10));
});