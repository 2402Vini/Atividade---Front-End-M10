// Funções utilitárias
const obterElemento = (id) => document.getElementById(id);
const formataMoeda = (valor) => valor.toFixed(2).replace('.', ',');

// Funções puras
export const valorNegativo = (valor) => valor < 0;

// Atualizar tela
export const atualizarInterface = (gastosPorCategorias) => {

    const categorias = gastosPorCategorias.categorias;

    categorias.forEach(({nome, valor}) => {
        const elemento = obterElemento(nome);
        elemento.textContent = `${nome}: R$ ${formataMoeda(valor)}`
    });

    const elementoTotal = obterElemento ("total");
    elementoTotal.textContent = `Total: R$ ${formataMoeda(gastosPorCategorias.obterTotal())}`
}