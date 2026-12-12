document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. CALCULADORA DE DESCONTOS
    // ==========================================
    const btnDesconto = document.getElementById("btn-desconto");
    const resDesconto = document.getElementById("res-desconto");

    btnDesconto.addEventListener("click", () => {
        const preco = parseFloat(document.getElementById("desc-preco").value);
        const percentual = parseFloat(document.getElementById("desc-percentual").value);

        if (isNaN(preco) || preco <= 0 || isNaN(percentual) || percentual < 0) {
            exibirResultado(resDesconto, "Por favor, informe um preço e um percentual válidos.", true);
            return;
        }

        const economizado = preco * (percentual / 100);
        const precoFinal = preco - economizado;

        const html = `
            <strong>Resultado do Desconto:</strong><br>
            • Preço original: R$ ${preco.toFixed(2)}<br>
            • Desconto (${percentual}%): R$ ${economizado.toFixed(2)} economizados<br>
            <strong>• Preço Final: R$ ${precoFinal.toFixed(2)}</strong>
        `;
        exibirResultado(resDesconto, html, false);
    });

    // ==========================================
    // 2. CALCULADORA DE PARCELAS
    // ==========================================
    const btnParcela = document.getElementById("btn-parcela");
    const resParcela = document.getElementById("res-parcela");

    btnParcela.addEventListener("click", () => {
        const total = parseFloat(document.getElementById("parc-total").value);
        const qtd = parseInt(document.getElementById("parc-qtd").value);

        if (isNaN(total) || total <= 0 || isNaN(qtd) || qtd <= 0) {
            exibirResultado(resParcela, "Informe um valor total e uma quantidade de parcelas válidos.", true);
            return;
        }

        const valorParcela = total / qtd;

        const html = `
            <strong>Resultado do Parcelamento:</strong><br>
            • Valor Total: R$ ${total.toFixed(2)}<br>
            • Quantidade de parcelas: ${qtd}x sem juros<br>
            <strong>• Valor por parcela: R$ ${valorParcela.toFixed(2)}</strong>
        `;
        exibirResultado(resParcela, html, false);
    });

    // ==========================================
    // 3. SIMULADOR DE INVESTIMENTOS
    // ==========================================
    const btnInvestimento = document.getElementById("btn-investimento");
    const resInvestimento = document.getElementById("res-investimento");

    btnInvestimento.addEventListener("click", () => {
        const inicial = parseFloat(document.getElementById("inv-inicial").value) || 0;
        const aporte = parseFloat(document.getElementById("inv-aporte").value) || 0;
        const taxa = parseFloat(document.getElementById("inv-taxa").value);
        const meses = parseInt(document.getElementById("inv-meses").value);

        if (isNaN(taxa) || taxa < 0 || isNaN(meses) || meses <= 0) {
            exibirResultado(resInvestimento, "Informe uma taxa de rendimento e um período em meses válidos.", true);
            return;
        }

        let saldoAcumulado = inicial;
        const totalInvestido = inicial + (aporte * meses);
        const taxaDecimal = taxa / 100;

        for (let i = 1; i <= meses; i++) {
            saldoAcumulado += saldoAcumulado * taxaDecimal;
            saldoAcumulado += aporte;
        }

        const rendimentoObtido = saldoAcumulado - totalInvestido;

        const html = `
            <strong>Resultado da Simulação:</strong><br>
            • Total Investido: R$ ${totalInvestido.toFixed(2)}<br>
            • Rendimento Obtido: R$ ${rendimentoObtido.toFixed(2)}<br>
            <strong>• Saldo Final Acumulado: R$ ${saldoAcumulado.toFixed(2)}</strong>
        `;
        exibirResultado(resInvestimento, html, false);
    });

    // ==========================================
    // 4. DIVISOR DE DESPESAS (INTERATIVO COM REMOÇÃO)
    // ==========================================
    let listaDespesas = []; // Array de objetos { id, descricao, valor }

    const inputDesc = document.getElementById("desp-desc");
    const inputValor = document.getElementById("desp-valor");
    const btnAddDespesa = document.getElementById("btn-add-despesa");
    const ulLista = document.getElementById("lista-despesas");
    const btnDividir = document.getElementById("btn-dividir");
    const resDespesas = document.getElementById("res-despesas");

    // Adicionar despesa ao array e atualizar a tela
    btnAddDespesa.addEventListener("click", () => {
        const desc = inputDesc.value.trim();
        const valor = parseFloat(inputValor.value);

        if (!desc || isNaN(valor) || valor <= 0) {
            alert("Informe uma descrição e um valor numérico válido para a despesa.");
            return;
        }

        const novaDespesa = {
            id: Date.now(), // ID único para facilitar a remoção
            descricao: desc,
            valor: valor
        };

        listaDespesas.push(novaDespesa);
        
        // Limpar inputs
        inputDesc.value = "";
        inputValor.value = "";

        atualizarListaDOM();
    });

    // Função para renderizar a lista no DOM e associar o botão de exclusão
    function atualizarListaDOM() {
        ulLista.innerHTML = "";

        if (listaDespesas.length === 0) {
            ulLista.innerHTML = '<li class="empty-item">Nenhuma despesa cadastrada até o momento.</li>';
            return;
        }

        listaDespesas.forEach((item) => {
            const li = document.createElement("li");
            li.innerHTML = `
                <span><strong>${item.descricao}</strong>: R$ ${item.valor.toFixed(2)}</span>
                <button class="btn-remove" data-id="${item.id}">Excluir</button>
            `;
            ulLista.appendChild(li);
        });

        // Adicionar evento nos botões de excluir
        document.querySelectorAll(".btn-remove").forEach((btn) => {
            btn.addEventListener("click", (e) => {
                const idParaRemover = Number(e.target.getAttribute("data-id"));
                listaDespesas = listaDespesas.filter(item => item.id !== idParaRemover);
                atualizarListaDOM();
            });
        });
    }

    // Calcular divisão final
    btnDividir.addEventListener("click", () => {
        const qtdPessoas = parseInt(document.getElementById("desp-pessoas").value);

        if (listaDespesas.length === 0) {
            exibirResultado(resDespesas, "Cadastre ao menos uma despesa antes de dividir a conta.", true);
            return;
        }

        if (isNaN(qtdPessoas) || qtdPessoas <= 0) {
            exibirResultado(resDespesas, "A quantidade de pessoas deve ser maior que zero.", true);
            return;
        }

        const totalAcumulado = listaDespesas.reduce((acc, item) => acc + item.valor, 0);
        const valorPorPessoa = totalAcumulado / qtdPessoas;

        const html = `
            <strong>Divisão da Conta:</strong><br>
            • Total das Despesas: R$ ${totalAcumulado.toFixed(2)}<br>
            • Quantidade de Pessoas: ${qtdPessoas}<br>
            <strong>• Valor por Pessoa: R$ ${valorPorPessoa.toFixed(2)}</strong>
        `;
        exibirResultado(resDespesas, html, false);
    });

    // Helper para exibir resultados ou erros nas caixas
    function exibirResultado(elementoDOM, mensagemHTML, isErro) {
        elementoDOM.classList.remove("hidden", "erro");
        if (isErro) {
            elementoDOM.classList.add("erro");
        }
        elementoDOM.innerHTML = mensagemHTML;
    }
    });