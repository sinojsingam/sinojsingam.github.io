const degradation_ctx = document.getElementById('degradation-chart');

const myLineChart = new Chart(degradation_ctx, {
    type: 'line',
    data: {
        labels: ['2005', '2006', '2007', '2008', '2009', '2010', '2011'],
        datasets: [
            {
                label: 'Shannon Diversity Index',
                data: [0.1508835,0.2543386,0.3126965,0.2350208,0.3786524,0.3554767,0.4598596],
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
                fill: false
            },
            {
                label: 'Patch Density',
                data: [0.3455097,0.6261875,0.5727323,0.6832060,0.8947783,0.4740021,0.99],
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1,
                fill: false
            },
            {
                label: 'Mean Contiguity',
                data: [0.5162301,0.4878781,0.4948014,0.4975281,0.4607722,0.5320168,0.4734070],
                borderColor: 'rgba(255, 159, 64, 1)',
                borderWidth: 1,
                fill: false
            }
        ]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

const validation_ctx = document.getElementById('validation-chart');


const validationChart = new Chart(validation_ctx, {
    type: 'bar',
    data: {
      labels: ['2005', '2006', '2007', '2008', '2009', '2010', '2011'],
      datasets: [{
        label: 'Overall validation accuracy',
        data: [0.99, 0.85, 0.8, 0.78, 0.79, 0.75, 0.72],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
