


const vendas = {

  
  // 1. FATURAMENTO MENSAL (para gráfico)
 
  meses: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
  faturamentoMensal: [12000, 15000, 18000, 22000, 17000, 25000, 27000, 30000, 26000, 32000, 40000, 45000],

  
  // 2. PRODUTOS MAIS VENDIDOS (para gráfico de barras)

  produtosMaisVendidos: [
    { nome: "Produto A", quantidade: 120 },
    { nome: "Produto B", quantidade: 95 },
    { nome: "Produto C", quantidade: 76 },
    { nome: "Produto D", quantidade: 50 },
    { nome: "Produto E", quantidade: 38 }
  ],

  
  // 3. VENDAS POR REGIÃO (para gráfico em pizza)
 
  vendasPorRegiao: {
    Norte: 30000,
    Sul: 45000,
    Leste: 25000,
    Oeste: 20000,
    Centro: 28000
  },

  
  // 4. VENDAS POR DIA (para gráfico de linha mais detalhado)
 
  vendasPorDia: [
    { dia: "01", total: 450 },
    { dia: "02", total: 520 },
    { dia: "03", total: 610 },
    { dia: "04", total: 480 },
    { dia: "05", total: 530 },
    { dia: "06", total: 700 },
    { dia: "07", total: 780 }
  ]
};
