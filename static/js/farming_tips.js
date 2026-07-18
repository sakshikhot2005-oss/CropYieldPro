document.addEventListener('DOMContentLoaded', function() {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const rainfall = parseFloat(urlParams.get('rainfall'));
    const soilQuality = parseInt(urlParams.get('soil'));
    const farmSize = parseFloat(urlParams.get('size'));
    const sunlight = parseInt(urlParams.get('sunlight'));
    const fertilizer = parseFloat(urlParams.get('fertilizer'));
    const predictedYield = urlParams.get('yield');

    // Display farm summary
    document.getElementById('predictedYield').textContent = predictedYield;
    document.getElementById('rainfallValue').textContent = rainfall + ' mm';
    document.getElementById('soilQualityValue').textContent = soilQuality + '/10';
    document.getElementById('farmSizeValue').textContent = farmSize + ' ha';
    document.getElementById('sunlightValue').textContent = sunlight + ' hrs';
    document.getElementById('fertilizerValue').textContent = fertilizer + ' kg';
    
    // Calculate yield potential (simplified for demo)
    const yieldPotential = Math.min(100, Math.round((parseInt(predictedYield) / 650) * 100));
    document.getElementById('yieldPotential').textContent = yieldPotential + '%';

    // Generate personalized tips
    generateSoilTips(soilQuality);
    generateWaterTips(rainfall);
    generateSunlightTips(sunlight);
    generateFertilizerTips(fertilizer);
    generateActionPlan(soilQuality, rainfall, sunlight, fertilizer, yieldPotential);
});

function generateSoilTips(quality) {
    const soilTips = document.getElementById('soilTips');
    let tips = '';
    
    if (quality < 4) {
        tips = `
            <div class="alert alert-danger">
                <h5><i class="fas fa-exclamation-triangle me-2"></i>Urgent Improvement Needed</h5>
                <p>Your soil quality is very poor. Immediate action is required:</p>
                <ul>
                    <li>Add 5-10 tons of organic compost per hectare</li>
                    <li>Test soil pH and adjust with lime or sulfur</li>
                    <li>Consider planting green manure crops like clover</li>
                    <li>Implement no-till practices to prevent erosion</li>
                </ul>
            </div>
            <div class="mt-3">
                <h5>Recommended Soil Amendments:</h5>
                <div class="row">
                    <div class="col-md-6">
                        <div class="card mb-2">
                            <div class="card-body">
                                <h6><i class="fas fa-tree text-success me-2"></i>Organic Matter</h6>
                                <p>Compost, manure, leaf mold</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="card mb-2">
                            <div class="card-body">
                                <h6><i class="fas fa-prescription-bottle text-warning me-2"></i>Mineral Additives</h6>
                                <p>Rock phosphate, greensand</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else if (quality < 7) {
        tips = `
            <div class="alert alert-warning">
                <h5><i class="fas fa-info-circle me-2"></i>Moderate Improvement Needed</h5>
                <p>Your soil could benefit from these improvements:</p>
                <ul>
                    <li>Add 2-5 tons of compost per hectare</li>
                    <li>Rotate crops to balance nutrient demands</li>
                    <li>Use cover crops during off-seasons</li>
                    <li>Test for specific nutrient deficiencies</li>
                </ul>
            </div>
        `;
    } else {
        tips = `
            <div class="alert alert-success">
                <h5><i class="fas fa-check-circle me-2"></i>Good Soil Quality</h5>
                <p>Maintain your soil health with these practices:</p>
                <ul>
                    <li>Continue adding 1-2 tons of organic matter annually</li>
                    <li>Rotate crops to prevent pest buildup</li>
                    <li>Monitor soil nutrients every 2-3 years</li>
                    <li>Consider reduced tillage to preserve structure</li>
                </ul>
            </div>
        `;
    }
    
    soilTips.innerHTML = tips;
}

function generateWaterTips(rainfall) {
    const waterTips = document.getElementById('waterTips');
    let tips = '';
    
    if (rainfall < 500) {
        tips = `
            <h5 class="text-danger"><i class="fas fa-exclamation-triangle me-2"></i>Low Rainfall Area</h5>
            <p>Your farm receives limited rainfall. Recommendations:</p>
            <ul>
                <li>Implement drip irrigation for water efficiency</li>
                <li>Mulch heavily to retain soil moisture</li>
                <li>Choose drought-resistant crop varieties</li>
                <li>Collect rainwater in storage tanks</li>
                <li>Water early morning to reduce evaporation</li>
            </ul>
            <div class="mt-3">
                <h6>Recommended Drought-Tolerant Crops:</h6>
                <span class="badge bg-primary me-1">Sorghum</span>
                <span class="badge bg-primary me-1">Millet</span>
                <span class="badge bg-primary me-1">Chickpeas</span>
                <span class="badge bg-primary me-1">Cowpeas</span>
            </div>
        `;
    } else if (rainfall > 1200) {
        tips = `
            <h5 class="text-primary"><i class="fas fa-umbrella me-2"></i>High Rainfall Area</h5>
            <p>Your farm receives abundant rainfall. Recommendations:</p>
            <ul>
                <li>Ensure proper field drainage to prevent waterlogging</li>
                <li>Plant on raised beds to improve root zone aeration</li>
                <li>Time planting to avoid peak rainy seasons</li>
                <li>Use cover crops to prevent soil erosion</li>
                <li>Monitor for fungal diseases during wet periods</li>
            </ul>
        `;
    } else {
        tips = `
            <h5 class="text-success"><i class="fas fa-check-circle me-2"></i>Optimal Rainfall</h5>
            <p>Your rainfall is well-suited for most crops. Best practices:</p>
            <ul>
                <li>Monitor soil moisture to optimize irrigation</li>
                <li>Use mulch to regulate soil moisture</li>
                <li>Implement contour planting on slopes</li>
                <li>Consider small-scale water storage for dry spells</li>
            </ul>
        `;
    }
    
    waterTips.innerHTML = tips;
}

// [Similar functions for generateSunlightTips, generateFertilizerTips, generateActionPlan...]

function generateActionPlan(soil, rain, sun, fert, potential) {
    const actionPlan = document.getElementById('actionPlan');
    let priority = '';
    let steps = '';
    
    if (potential < 60) {
        priority = 'High Priority Improvements';
        steps = `
            <div class="alert alert-danger">
                <h5><i class="fas fa-exclamation-triangle me-2"></i>Urgent Action Needed</h5>
                <p>Your yield potential is significantly below optimal. Focus on:</p>
                <ol>
                    <li>Soil amendment (first 7 days)</li>
                    <li>Irrigation system evaluation (days 8-14)</li>
                    <li>Crop variety selection (days 15-21)</li>
                    <li>Fertilizer program adjustment (days 22-30)</li>
                </ol>
            </div>
        `;
    } else if (potential < 80) {
        priority = 'Moderate Improvements';
        steps = `
            <div class="alert alert-warning">
                <h5><i class="fas fa-info-circle me-2"></i>Recommended Enhancements</h5>
                <p>Your farm has good potential with some improvements:</p>
                <ol>
                    <li>Soil testing and targeted amendments (first 10 days)</li>
                    <li>Water management optimization (days 11-20)</li>
                    <li>Fertilizer schedule refinement (days 21-30)</li>
                </ol>
            </div>
        `;
    } else {
        priority = 'Fine-Tuning';
        steps = `
            <div class="alert alert-success">
                <h5><i class="fas fa-check-circle me-2"></i>Maintenance and Optimization</h5>
                <p>Your farm is performing well. Focus on:</p>
                <ol>
                    <li>Monitoring soil health (ongoing)</li>
                    <li>Precision agriculture techniques (days 1-15)</li>
                    <li>Record-keeping for continuous improvement (days 16-30)</li>
                </ol>
            </div>
        `;
    }
    
    actionPlan.innerHTML = `
        <h5>${priority}</h5>
        ${steps}
        <div class="mt-3">
            <h6>Weekly Checklist:</h6>
            <div class="row">
                <div class="col-md-3">
                    <div class="card">
                        <div class="card-header bg-primary text-white">Week 1</div>
                        <div class="card-body">
                            <ul class="list-unstyled">
                                <li><i class="fas fa-check text-success me-2"></i>Soil test</li>
                                <li><i class="fas fa-check text-success me-2"></i>Plan amendments</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card">
                        <div class="card-header bg-primary text-white">Week 2</div>
                        <div class="card-body">
                            <ul class="list-unstyled">
                                <li><i class="fas fa-check text-success me-2"></i>Apply compost</li>
                                <li><i class="fas fa-check text-success me-2"></i>Check irrigation</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card">
                        <div class="card-header bg-primary text-white">Week 3</div>
                        <div class="card-body">
                            <ul class="list-unstyled">
                                <li><i class="fas fa-check text-success me-2"></i>Monitor growth</li>
                                <li><i class="fas fa-check text-success me-2"></i>Adjust fertilizer</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card">
                        <div class="card-header bg-primary text-white">Week 4</div>
                        <div class="card-body">
                            <ul class="list-unstyled">
                                <li><i class="fas fa-check text-success me-2"></i>Evaluate results</li>
                                <li><i class="fas fa-check text-success me-2"></i>Plan next cycle</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}