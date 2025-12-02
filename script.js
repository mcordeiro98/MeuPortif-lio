

// 🔹 CARD 1 – Faturamento total (soma do ano)
const totalFaturamento = vendas.faturamentoMensal.reduce((a, b) => a + b);
document.getElementById("faturamento-total").innerText = "R$ " + totalFaturamento.toLocaleString("pt-BR");

// 🔹 CARD 2 – Produto mais vendido
const produtoMaisVendido = vendas.produtosMaisVendidos[0].nome;
document.getElementById("produto-top").innerText = produtoMaisVendido;

// 🔹 CARD 3 – Região com maior venda
const regiaoTop = Object.entries(vendas.vendasPorRegiao).sort((a, b) => b[1] - a[1])[0];
document.getElementById("regiao-top").innerText = `${regiaoTop[0]} (R$ ${regiaoTop[1].toLocaleString("pt-BR")})`;



// 📈 GRÁFICO 1 – Faturamento Mensal

new Chart(document.getElementById("graficoFaturamento"), {
  type: "line",
  data: {
    labels: vendas.meses,
    datasets: [{
      label: "Faturamento (R$)",
      data: vendas.faturamentoMensal,
      borderColor: "#00BFFF", // Deep Sky Blue (Neon)
      backgroundColor: "rgba(0, 191, 255, 0.2)",
      borderWidth: 2,
      tension: 0.3
    }]
  },
  options: {
    plugins: {
      legend: { labels: { color: '#f1f1f1' } }
    },
    scales: {
      y: {
        ticks: { color: '#f1f1f1' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
      x: {
        ticks: { color: '#f1f1f1' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      }
    }
  }
});



// 📊 GRÁFICO 2 – Produtos Mais Vendidos

new Chart(document.getElementById("graficoProdutos"), {
  type: "bar",
  data: {
    labels: vendas.produtosMaisVendidos.map(p => p.nome),
    datasets: [{
      label: "Quantidade Vendida",
      data: vendas.produtosMaisVendidos.map(p => p.quantidade),
      backgroundColor: "#39FF14" // Neon Green
    }]
  },
  options: {
    plugins: {
      legend: { labels: { color: '#f1f1f1' } }
    },
    scales: {
      y: {
        ticks: { color: '#f1f1f1' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
      x: {
        ticks: { color: '#f1f1f1' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      }
    }
  }
});



// 🥧 GRÁFICO 3 – Vendas por Região

new Chart(document.getElementById("graficoRegioes"), {
  type: "pie",
  data: {
    labels: Object.keys(vendas.vendasPorRegiao),
    datasets: [{
      data: Object.values(vendas.vendasPorRegiao),
      backgroundColor: ["#00BFFF", "#39FF14", "#FFD700", "#FF1493", "#9400D3"] // Neon Blue, Green, Yellow, Pink, Violet
    }]
  },
  options: {
    plugins: {
      legend: { labels: { color: '#f1f1f1' } }
    }
  }
});



// 📉 GRÁFICO 4 – Vendas por Dia

new Chart(document.getElementById("graficoDias"), {
  type: "line",
  data: {
    labels: vendas.vendasPorDia.map(d => d.dia),
    datasets: [{
      label: "Vendas por Dia",
      data: vendas.vendasPorDia.map(d => d.total),
      borderColor: "#FF5733", // Neon Orange/Red
      backgroundColor: "rgba(255, 87, 51, 0.2)",
      borderWidth: 2,
      tension: 0.4
    }]
  },
  options: {
    plugins: {
      legend: { labels: { color: '#f1f1f1' } }
    },
    scales: {
      y: {
        ticks: { color: '#f1f1f1' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
      x: {
        ticks: { color: '#f1f1f1' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      }
    }
  }
});
