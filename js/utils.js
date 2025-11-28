const obterElemento = (id) => document.getElementById(id);

export const valorNegativo = (valor) => valor < 0;

const formataMoeda = (valor) => Number(valor).toFixed(2).replace(',',',')



export const atualizaInterface = (gastosPorCategoria) => {
    
    const categorias = gastosPorCategoria.categorias;

    categorias.forEach(categoria => {
  const elemento = obterElemento(categoria.nome);
  elemento.textContent = `${categoria.nome}: R$ ${formataMoeda(categoria.valor)}`;
});


    const elementoTotal = obterElemento("total");
    elementoTotal.textContent = `Total: R$ ${formataMoeda(gastosPorCategoria.obterTotal())}`
};

