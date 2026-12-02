$(document).ready(function () {
    const urlListarPessoas = baseURL + "/pessoas/listar";


    $.get(urlListarPessoas).done(function(response) {
        const tabelaHtml = renderizarTabela (response);
        $("#tabelaPessoas").html(tabelaHtml);
         console.log("Listar Pessoas: " + JSON.stringify(response));
    }).fail(function(error) {
        console.log("Deu erro: " + JSON.stringify(error));
    });


    $(".cadastrarPessoa").on("click", function() {

        $("#tituloModal").text("Cadastrar Pessoa");
    });


    $("#tabelaPessoas").on("click", ".btnEditar", function() {
        const id = $(this).val();

        const pessoaEditarUrl = `/pessoas/${id}/editar`
        const urleditarPessoas = baseURL + "pessoaEditarUrl";


        $("#tituloModal").text("Editar Pessoa");

        $.get(urleditarPessoas).done(function(response) {
            const tabelaHtml = renderizarTabela (response);
            $("#tabelaPessoas").html(tabelaHtml);
            console.log("Listar Pessoas: " + JSON.stringify(response));
        }).fail(function(error) {
            console.log("Deu erro: " + JSON.stringify(error));
        });
        
        $("#modalPessoa").modal("show");

    });


    $("#tabelaPessoas").on("click", ".btnExcluir", function() {
        var id = $(this).val();
        
        // remove o html da tabela, no caso a linha clicada
        $(this).closest("tr").remove();
    });

    function montarTablea() {
        for (const pessoa of listaPessoas) {
            // PHP = pessoa->id  JS = pessoa.id
            
        }
    }


    function criarCabecalho() {
        const cabecalho = `
            <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th>Ações</th>
            </tr>
        `;
    }

    function renderizarTabela(pessoas){
        const tabelaHead = `
        <thead>
            ${criarCorpoTabela()}
        </thead>`
        const tabelaBody = `
        <tbodY>
            ${criarCorpoTabela(pessoas)}
        <tbody>
        `;

        const tabelaHtml = `
            ${tabelaHead}
            ${tabelaBody}
        `;
    }


    function criarCorpoTabela(pessoas){
        let corpohtml = "";
        for(const pessoa of pessoas) {
            corpohtml += `
            <tr>
                <td>${pessoa.id}</td>
                <td>${pessoa.nom}e</td>
                <td>${pessoa.email}</td>
                <td>${pessoa.telefone}</td>
                <td>
                    <button value="${pessoa.id}" type="button" class="btn btn-warning btnEditar">Editar</button>
                    <button value="${pessoa.id}" type="button" class="btn btn-danger btnExcluir">Excluir</button>
                </td>
            </tr>
            `
        }
        return corpohtml;
    }
});