import { Categoria, ListaGastosPorCategoria } from "./classes.js";
import { atualizaInterface } from "./utils.js";
import { GraficoGastos } from "./grafico.js";
import { valorValido } from "./validacoes.js";

const gastosPorCategoria = new ListaGastosPorCategoria(
  new Categoria("alimentacao"),
  new Categoria("transporte"),
  new Categoria("lazer"),
  new Categoria("outros")
);

const formulario = document.querySelector('form');
const ctx = document.getElementById('graficoGastos').getContext('2d');
const grafico = new GraficoGastos(ctx, gastosPorCategoria.categorias);

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const valorInformado = formulario.elements.valor.value;
  const categoriaInformada = formulario.elements.categoria.value;

  if (!valorValido(valorInformado)) {
    alert('Por favor, insira um valor positivo válido.');
    return;
  }

  const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);
  categoria.adicionarValor(valorInformado);

  atualizaInterface(gastosPorCategoria);
  grafico.atualizar(gastosPorCategoria.categorias);

  formulario.reset();
});




