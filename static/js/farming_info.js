document.addEventListener('DOMContentLoaded', function() {
    // Soil Quality Chart
    const soilCtx = document.getElementById('soilQualityChart').getContext('2d');
    new Chart(soilCtx, {
        type: 'bar',
        data: {
            labels: ['Poor (1-3)', 'Fair (4-6)', 'Good (7-8)', 'Excellent (9-10)'],
            datasets: [{
                label: 'Recommended Crops',
                data: [2, 5, 15, 25],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(75, 192, 192, 0.7)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(75, 192, 192, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Crop Variety by Soil Quality'
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Number of Suitable Crops'
                    }
                }
            }
        }
    });

    // Rainfall Chart
    const rainCtx = document.getElementById('rainfallChart').getContext('2d');
    new Chart(rainCtx, {
        type: 'doughnut',
        data: {
            labels: ['Low (<500mm)', 'Moderate (500-1000mm)', 'High (>1000mm)'],
            datasets: [{
                data: [30, 40, 30],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(75, 192, 192, 0.7)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
});