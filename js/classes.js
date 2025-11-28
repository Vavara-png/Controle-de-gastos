export class Categoria {
  //Encapsulamento com campos privados
  #nome;
  #valor;
  constructor(nome){
    this.#nome = nome;
    this.#valor = 0;
  }
  // Uso dos getters
  get valor(){
    return this.#valor
  }

  get nome(){
    return this.#nome
  }
  //manipular o estado
  adicionarValor(valor) {
  const numero = parseFloat(valor);
  if (!isNaN(numero) && numero > 0) {
    this.#valor += numero;
  }
}

}

export class ListaGastosPorCategoria{
    #categorias;
    constructor(...categorias){
        this.#categorias = categorias;
    }
    get categorias(){
        return this.#categorias;
    }
    obterCategoriaPorNome(nome){
        return this.#categorias.find((categoria => categoria.nome == nome));
    }
    obterTotal(){
        // redução reduce - dados 
        return this.#categorias.reduce((total, Categoria) => total + Categoria.valor, 0);
    }
}