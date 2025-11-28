export class GraficoGastos {
  constructor(ctx, categorias) {
    this.chart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: categorias.map(c => c.nome),
        datasets: [{
          data: categorias.map(c => c.valor),
          backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0']
        }]
      }
    });
  }

  atualizar(categorias) {
    this.chart.data.datasets[0].data = categorias.map(c => c.valor);
    this.chart.update();
  }
}
