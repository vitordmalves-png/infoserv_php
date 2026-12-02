<!DOCTYPE html>
<html lang="pt-br">
<head>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.1/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-B/GM4XqrwHnWXNOWMbloTmrYXZg10cakYGmpfsR/bbzQ6JAJI4ihuyADKLnBgrCe" crossorigin="anonymous">
    <script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.1/dist/js/bootstrap.bundle.min.js" integrity="sha384-1a/pXj49ZQ1aHEmrJ+gMw1otqoVsYwlEnlD8mIfY2TV03r20Y0CN7uqx1tQogjPL" crossorigin="anonymous"></script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script type="text/javascript">
        const baseURL = <?= json_encode("http://localhost" . BASE_URL, JSON_UNESCAPED_UNICODE) ?>
    </script>
    <title>Sistema Infoserv - login</title>
</head>
<style>h1 {
  text-align: center;
}
</style>
<body>
  <form class="d-flex justify-content-center align-items-center vh-100">
        <div class="menu show position-static"
        style="width: 100%; max-width: 400px;">
        
    <form class="d-flex flex-column gap-3 p-3">
        <div class="d-flex justify-content-center">
            <img src="https://media.tenor.com/n1AYVbwRmSgAAAAj/alien-alien-dance.gif">
        </div>
        <div>
            <h1>Tela de Login</h1>
        </div>
        <div class=">
        <label for="exampleMenuFormEmail1" class="form-label">Endereço de E-mail</label>
        <input type="email" class="form-control" id="exampleMenuFormEmail1" placeholder="email@exemplo.com">
        </div>
        <div>
        <label for="exampleMenuFormPassword1" class="form-label">Senha</label>
        <input type="password" class="form-control" id="exampleMenuFormPassword1" placeholder="Senha">
        </div>
        <div class="form-field">
        <input type="checkbox" id="checkLabel" class="check" />
        <label for="checkLabel">Salvar Login</label>
        </div>
        <div class="d-flex justify-content-center">
            <button type="button" class="btn-solid theme-primary" href=#>Login</button>
        </div>
        </form>
    </form>
</div>
</nav>
</div>
</html>