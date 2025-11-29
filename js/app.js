// Modularização (ES Modules)
import {categoria, listaGastosPorCategoria} from "./classes.js";
import { valorNegativo, atualizarInterface} from "./utils.js";

// POO
const gastosPorCategorias = new listaGastosPorCategoria(
    new categoria("alimentacao"),
    new categoria("transporte"),
    new categoria("lazer"),
    new categoria("outros")
)

// Manipulação do DOM
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (evento) => {

    //Prevenção do comportamento padrão
    evento.preventDefault();

    const valorInformado = formulario.elements.valor.value;
    const categoriaInformada = formulario.elements.categoria.value;

    if (valorNegativo(valorInformado)) {
        alert("Valor inválido. Digite um número positivo.");
        return;
    }

    const categoria = gastosPorCategorias.obterCategoriaPorNome(categoriaInformada);
    categoria.adicionarValor(valorInformado);

    atualizarInterface(gastosPorCategorias);
    formulario.reset();
})