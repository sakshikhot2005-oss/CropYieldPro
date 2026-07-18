// Sample user data (in a real app, this would be handled by a backend)
const users = [];

// DOM Elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const predictionForm = document.getElementById('predictionForm');
const predictionSection = document.getElementById('predict');
const predictionResult = document.getElementById('predictionResult');
let predictionChart = null;

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in (in a real app, this would check session/localStorage)
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        showPredictionSection();
    }
    
    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // In a real app, this would be an API call to your backend
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            showPredictionSection();
            $('#loginModal').modal('hide');
            showToast('Login successful!', 'success');
        } else {
            showToast('Invalid email or password', 'danger');
        }
    });
    
    // Signup form submission
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        
        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'danger');
            return;
        }
        
        // Check if user already exists
        if (users.some(u => u.email === email)) {
            showToast('Email already registered', 'danger');
            return;
        }
        
        // Add new user (in a real app, this would be an API call)
        const newUser = { name, email, password };
        users.push(newUser);
        
        // Log in the new user
        localStorage.setItem('loggedInUser', JSON.stringify(newUser));
        showPredictionSection();
        $('#signupModal').modal('hide');
        showToast('Account created successfully!', 'success');
    });
    
    // Prediction form submission
    predictionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        predictYield();
    });
});

// Show prediction section after login
function showPredictionSection() {
    predictionSection.classList.remove('d-none');
    predictionSection.style.display = 'block';
    
    // Scroll to prediction section
    setTimeout(() => {
        predictionSection.scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Predict yield function
function predictYield() {
    // Get form values
    const rainfall = parseFloat(document.getElementById('rainfall').value);
    const soilQuality = parseInt(document.getElementById('soilQuality').value);
    const farmSize = parseFloat(document.getElementById('farmSize').value);
    const sunlight = parseInt(document.getElementById('sunlight').value);
    const fertilizer = parseFloat(document.getElementById('fertilizer').value);
    

    
    // In a real app, this would be an API call to your ML model
    // For demo purposes, we'll use a simple linear regression formula based on the dataset
    // This is a simplified approximation - a real model would be more sophisticated
    
    // Coefficients derived from analyzing the dataset
    const coefficients = {
        rainfall: 0.15,
        soilQuality: 25,
        farmSize: 0.5,
        sunlight: 10,
        fertilizer: 0.2,
        intercept: -50
    };
    
    // Calculate predicted yield
    let predictedYield = 
        coefficients.rainfall * rainfall +
        coefficients.soilQuality * soilQuality +
        coefficients.farmSize * farmSize +
        coefficients.sunlight * sunlight +
        coefficients.fertilizer * fertilizer +
        coefficients.intercept;
    
    // Ensure yield is within reasonable bounds
    predictedYield = Math.max(50, Math.min(650, predictedYield));
    predictedYield = Math.round(predictedYield);
    
    // Display result
    displayPredictionResult(predictedYield);
}

// Display prediction result
function displayPredictionResult(yieldValue) {
    predictionResult.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <h3 class="prediction-value">${yieldValue} kg/ha</h3>
                <p class="text-muted">Predicted Crop Yield</p>
                <div class="chart-container" style="height: 300px;">
                    <canvas id="barChart"></canvas>
                </div>
            </div>
            <div class="col-md-6">
                <div class="chart-container" style="height: 300px;">
                    <canvas id="pieChart"></canvas>
                </div>
                <div class="mt-3">
                    <button class="btn btn-info me-2" id="farmingInfoBtn">
                        <i class="fas fa-info-circle"></i> Farming Tips
                    </button>
                    <button class="btn btn-warning" id="logoutBtn">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </button>
                </div>
            </div>
        </div>
    `;

    // Create charts
    createBarChart(yieldValue);
    createPieChart(yieldValue);
    
    // Add event listeners
    document.getElementById('farmingInfoBtn').addEventListener('click', showFarmingInfo);
    document.getElementById('logoutBtn').addEventListener('click', logoutUser);
}

function createBarChart(yieldValue) {
    const ctx = document.getElementById('barChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Your Farm', 'Region Average', 'Optimal Yield'],
            datasets: [{
                label: 'Yield Comparison (kg/ha)',
                data: [yieldValue, 350, 550],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function createPieChart(yieldValue) {
    const ctx = document.getElementById('pieChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Potential', 'Gap'],
            datasets: [{
                data: [yieldValue, 550-yieldValue],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 99, 132, 0.7)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Yield Potential vs Gap'
                }
            }
        }
    });
}
function showFarmingInfo() {
    // Hide prediction section
    document.getElementById('predict').classList.add('d-none');
    
    // Create and show farming info section
    const mainContainer = document.querySelector('main');
    mainContainer.innerHTML = `
        <section class="py-5" id="farmingInfo">
            <div class="container">
                <div class="row">
                    <div class="col-lg-12">
                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <h2>Farming Information</h2>
                            <button class="btn btn-primary" id="backToResults">
                                <i class="fas fa-arrow-left"></i> Back to Results
                            </button>
                        </div>
                        
                        <div class="card mb-4">
                            <div class="card-header bg-success text-white">
                                <h4>Optimal Farming Practices</h4>
                            </div>
                            <div class="card-body">
                                <div class="row">
                                    <div class="col-md-6">
                                        <h5><i class="fas fa-tint text-primary"></i> Water Management</h5>
                                        <p>Based on your rainfall data (${document.getElementById('rainfall').value}mm), 
                                        ${getWaterAdvice(document.getElementById('rainfall').value)}</p>
                                        
                                        <h5><i class="fas fa-sun text-warning"></i> Sunlight Optimization</h5>
                                        <p>With ${document.getElementById('sunlight').value} sunlight hours, 
                                        ${getSunlightAdvice(document.getElementById('sunlight').value)}</p>
                                    </div>
                                    <div class="col-md-6">
                                        <h5><i class="fas fa-flask text-danger"></i> Fertilizer Usage</h5>
                                        <p>Your fertilizer input of ${document.getElementById('fertilizer').value}kg 
                                        ${getFertilizerAdvice(document.getElementById('fertilizer').value)}</p>
                                        
                                        <h5><i class="fas fa-seedling text-success"></i> Soil Health</h5>
                                        <p>Soil quality index of ${document.getElementById('soilQuality').value}/10 suggests 
                                        ${getSoilAdvice(document.getElementById('soilQuality').value)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="card">
                            <div class="card-header bg-success text-white">
                                <h4>Seasonal Recommendations</h4>
                            </div>
                            <div class="card-body">
                                <div id="seasonalChart" style="height: 300px;"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
    
    // Add back button functionality
    document.getElementById('backToResults').addEventListener('click', () => {
        document.getElementById('farmingInfo').remove();
        document.getElementById('predict').classList.remove('d-none');
    });
    
    // Create seasonal chart
    createSeasonalChart();
}

function createSeasonalChart() {
    const ctx = document.getElementById('seasonalChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Recommended Planting Months',
                data: [0, 0, 30, 70, 90, 80, 40, 20, 50, 80, 60, 20],
                fill: true,
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Optimal Planting Calendar'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

// Helper functions for farming advice
function getWaterAdvice(rainfall) {
    if (rainfall < 500) return "consider implementing irrigation systems to supplement natural rainfall.";
    if (rainfall > 1500) return "ensure proper drainage to prevent waterlogging of crops.";
    return "your water conditions are optimal for most crops.";
}

function getSunlightAdvice(sunlight) {
    if (sunlight < 6) return "consider shade-tolerant crops or supplemental lighting.";
    if (sunlight > 10) return "you have excellent conditions for sun-loving crops.";
    return "your sunlight conditions are suitable for most common crops.";
}

function getFertilizerAdvice(fertilizer) {
    if (fertilizer < 500) return "suggests you might benefit from increased fertilizer application.";
    if (fertilizer > 1500) return "indicates you might be over-fertilizing - consider soil testing.";
    return "is within the recommended range for most crops.";
}

function getSoilAdvice(quality) {
    if (quality < 4) return "soil amendments may be necessary - consider composting or crop rotation.";
    if (quality > 7) return "your soil is in excellent condition for planting.";
    return "your soil could benefit from targeted improvements.";
}

function logoutUser() {
    localStorage.removeItem('loggedInUser');
    window.location.href = '/';  // Redirect to home page
}

function showFarmingInfo() {
    // Get all input values
    const rainfall = document.getElementById('rainfall').value;
    const soilQuality = document.getElementById('soilQuality').value;
    const farmSize = document.getElementById('farmSize').value;
    const sunlight = document.getElementById('sunlight').value;
    const fertilizer = document.getElementById('fertilizer').value;
    const predictedYield = document.querySelector('.prediction-value').textContent;
    
    // Redirect to farming tips page with parameters
    window.location.href = `/farming-tips?rainfall=${rainfall}&soil=${soilQuality}&size=${farmSize}&sunlight=${sunlight}&fertilizer=${fertilizer}&yield=${predictedYield}`;
}






// Update prediction chart
function updatePredictionChart(yieldValue) {
    const ctx = document.createElement('canvas');
    predictionResult.appendChild(ctx);
    
    if (predictionChart) {
        predictionChart.destroy();
    }
    
    predictionChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Your Prediction', 'Average Yield', 'High Yield'],
            datasets: [{
                label: 'Yield Comparison (kg/ha)',
                data: [yieldValue, 350, 550],
                backgroundColor: [
                    'rgba(40, 167, 69, 0.7)',
                    'rgba(108, 117, 125, 0.7)',
                    'rgba(40, 167, 69, 0.4)'
                ],
                borderColor: [
                    'rgba(40, 167, 69, 1)',
                    'rgba(108, 117, 125, 1)',
                    'rgba(40, 167, 69, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Show toast notification
function showToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type} border-0 position-fixed bottom-0 end-0 m-3`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    document.body.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    // Remove toast after it's hidden
    toast.addEventListener('hidden.bs.toast', function() {
        toast.remove();
    });
}