const prompt = require("prompt-sync")()

const quantasVezes = Number(prompt("Quantas vezes? "))

// As unidades que estão sendo convertidas estão inicialmento no seu valor do SI.

const opcoes = (valor, opcao) => {

    let resultado = 0

    switch (opcao) {
        case "km":
            resultado = valor / 1000
            break
        case "hm":
            resultado = valor / 100
            break
        case "dam":
            resultado = valor / 10
            break
        case "dm":
            resultado = valor * 10
            break
        case "cm":
            resultado = valor * 100
            break
        case "mm":
            resultado = valor * 1000
            break
        case "min":
            resultado = valor / 60
            break
        case "h":
            resultado = valor / 3600
            break
        case "F":
            resultado = (valor * 9 / 5) + 32
            break
        case "K":
            resultado = valor + 273.15
            break
        case "kg":
            resultado = valor / 1000
            break
        case "hg":
            resultado = valor / 100
            break
        case "dag":
            resultado = valor / 10
            break
        case "dg":
            resultado = valor * 10
            break
        case "cg":
            resultado = valor * 100
            break
        case "mg":
            resultado = valor * 1000
            break
        default:
            return "Valor ou opção não identificado(s)"
    }

    return `${resultado} ${opcao}`

}

for (let i = 0; i < quantasVezes; i++) {
    const valor = Number(prompt("Digite um valor: "))
    const opcao = prompt("Digite a opção desejada: ")

    console.log(opcoes(valor, opcao))
}