const prompt = require("prompt-sync")()

// As unidades que estão sendo convertidas estão inicialmento no seu valor do SI.

const opcoes = () => {

    const quantasVezes = Number(prompt("Digite quantas vezes você vai converter: "))

    for (let i = 0; i < quantasVezes; i++) {
        const valor = Number(prompt("Digite um valor: "))
        const opcao = prompt("Digite a opção desejada: ")

        let calculo

        switch (opcao) {
            case "km":
                calculo = valor / 1000
                break
            case "hm":
                calculo = valor / 100
                break
            case "dam":
                calculo = valor / 10
                break
            case "dm":
                calculo = valor * 10
                break
            case "cm":
                calculo = valor * 100
                break
            case "mm":
                calculo = valor * 1000
                break
            case "min":
                calculo = valor / 60
                break
            case "h":
                calculo = valor / 3600
                break
            case "F":
                calculo = (valor * 9 / 5) + 32
            case "K":
                calculo = valor + 273.15
                break
            case "kg":
                calculo = valor / 1000
                break
            case "hg":
                calculo = valor / 100
                break
            case "dag":
                calculo = valor / 10
                break
            case "dg":
                calculo = valor * 10
                break
            case "cg":
                calculo = valor * 100
                break
            case "mg":
                calculo = valor * 1000
                break
            default:
                return "Valor ou opção não identificado(s)"
        }

        const resultado = calculo
        console.log(resultado)
    }
}

opcoes()