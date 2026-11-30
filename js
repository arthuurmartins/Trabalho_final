function getById(id) {
    return document.getElementById(id);
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarResultado(elemento, mensagem, tipo) {
    elemento.innerText = mensagem;
    elemento.className = "resultado";

    if (tipo === "erro") {
        elemento.classList.add("erro");
    } else if (tipo === "sucesso") {
        elemento.classList.add("sucesso");
    }
}

function calcularCompra() {
    let preco = Number(getById("produto").value);
    let quantidadeTexto = getById("quantidade").value;
    let quantidade = parseInt(quantidadeTexto, 10);
    let quantidadeInformada = Number(quantidadeTexto);
    let cupom = getById("cupom").value.trim().toUpperCase();
    let entrega = getById("entrega").value;
    let pagamento = getById("pagamento").value;
    let resultado = getById("resultadoCompra");
    let parcelas = getById("parcelas");

    parcelas.innerText = "";

    if (isNaN(preco) || isNaN(quantidade) || quantidade <= 0 || quantidadeInformada !== quantidade) {
        mostrarResultado(resultado, "Informe uma quantidade inteira maior que zero.", "erro");
        return;
    }

    let subtotal = preco * quantidade;
    let desconto = 0;

    if (quantidade >= 5) {
        desconto = subtotal * 0.10;
    } else if (quantidade >= 3) {
        desconto = subtotal * 0.05;
    }

    let total = subtotal - desconto;
    let descontoCupom = 0;

    if (cupom === "ELY") {
        descontoCupom = total * 0.20;
        total = total - descontoCupom;
    } else if (cupom !== "" && cupom !== "FRETE") {
        mostrarResultado(resultado, "Cupom inválido. Use ELY ou FRETE.", "erro");
        return;
    }

    let freteGratis = false;

    if (entrega !== "expressa" && (total >= 200 || cupom === "FRETE")) {
        freteGratis = true;
    }

    let valorFrete = 0;
    if (!freteGratis) {
        if (entrega === "expressa") {
            valorFrete = 25;
        } else {
            valorFrete = 15;
        }
    }

    total = total + valorFrete;

    let textoPagamento = "";
    switch (pagamento) {
        case "pix":
            total = total * 0.95;
            textoPagamento = "Desconto de 5% no Pix aplicado.";
            break;
        case "debito":
            textoPagamento = "Pagamento no débito sem alteração.";
            break;
        case "credito":
            total = total * 1.03;
            textoPagamento = "Acréscimo de 3% no crédito aplicado.";
            break;
        default:
            mostrarResultado(resultado, "Selecione uma forma de pagamento válida.", "erro");
            return;
    }

    let mensagem = "Subtotal: " + formatarMoeda(subtotal) +
        "\nDesconto por quantidade: " + formatarMoeda(desconto) +
        "\nDesconto do cupom ELY: " + formatarMoeda(descontoCupom) +
        "\nFrete: " + (freteGratis ? "Grátis" : formatarMoeda(valorFrete)) +
        "\n" + textoPagamento +
        "\nTotal da compra: " + formatarMoeda(total);

    mostrarResultado(resultado, mensagem, "sucesso");

    let listaParcelas = "<strong>Opções de parcelamento (sem juros):</strong><ul>";
    for (let i = 1; i <= 12; i++) {
        let valorParcela = total / i;
        listaParcelas += "<li>" + i + "x de " + formatarMoeda(valorParcela) + "</li>";
    }
    listaParcelas += "</ul>";
    parcelas.innerHTML = listaParcelas;
}

function planejarCompra() {
    let valorMeta = Number(getById("valorMeta").value);
    let economiaMensal = Number(getById("economiaMensal").value);
    let resultado = getById("resultadoPlano");

    if (isNaN(valorMeta) || isNaN(economiaMensal) || valorMeta <= 0 || economiaMensal <= 0) {
        mostrarResultado(resultado, "Informe valores numéricos maiores que zero nos dois campos.", "erro");
        return;
    }

    let acumulado = 0;
    let mes = 0;
    let demonstrativo = "Planejamento mensal:\n";

    while (acumulado < valorMeta && mes < 1200) {
        mes++;
        acumulado = acumulado + economiaMensal;
        demonstrativo += "Mês " + mes + ": " + formatarMoeda(acumulado) + "\n";
    }

    if (acumulado >= valorMeta) {
        demonstrativo += "\nVocê alcançará sua meta em " + mes + " mês(es)!";
        mostrarResultado(resultado, demonstrativo, "sucesso");
    } else {
        mostrarResultado(resultado, "A meta não foi alcançada dentro do limite de simulação.", "erro");
    }
}

function limparCompra() {
    getById("produto").value = "150";
    getById("quantidade").value = "1";
    getById("cupom").value = "";
    getById("entrega").value = "normal";
    getById("pagamento").value = "pix";
    getById("resultadoCompra").innerText = "O resultado da sua compra aparecerá aqui.";
    getById("resultadoCompra").className = "resultado";
    getById("parcelas").innerText = "";
}

function limparPlanejamento() {
    getById("valorMeta").value = "";
    getById("economiaMensal").value = "";
    getById("resultadoPlano").innerText = "Seu planejamento aparecerá aqui.";
    getById("resultadoPlano").className = "resultado";
}

function limparTudo() {
    limparCompra();
    limparPlanejamento();
}

getById("btnCalcular").addEventListener("click", calcularCompra);
getById("btnPlanejar").addEventListener("click", planejarCompra);
getById("btnLimparCompra").addEventListener("click", limparCompra);
getById("btnLimparPlano").addEventListener("click", limparPlanejamento);

getById("btnSaudacao").addEventListener("click", function () {
    let nome = getById("nomeUsuario").value.trim();
    let mensagem = getById("mensagemSaudacao");

    if (nome === "") {
        mensagem.innerText = "Digite seu nome para receber a saudação.";
        mensagem.style.color = "var(--cor-erro)";
    } else {
        mensagem.innerText = "Olá, " + nome + "! Boas compras na Tech Store.";
        mensagem.style.color = "var(--cor-sucesso)";
    }
});

getById("btnTema").addEventListener("click", function () {
    document.body.classList.toggle("tema-claro");

    if (document.body.classList.contains("tema-claro")) {
        getById("btnTema").innerText = "Tema escuro";
    } else {
        getById("btnTema").innerText = "Tema claro";
    }
});

getById("btnInformacoes").addEventListener("click", function () {
    let texto = getById("textoExtra");

    if (texto.style.display === "none") {
        texto.style.display = "block";
        getById("btnInformacoes").innerText = "Ocultar informações";
    } else {
        texto.style.display = "none";
        getById("btnInformacoes").innerText = "Mostrar informações";
    }
});

getById("btnLimparTudo").addEventListener("click", function () {
    limparTudo();
    getById("nomeUsuario").value = "";
    getById("mensagemSaudacao").innerText = "Boas compras!";
});
