document.addEventListener("DOMContentLoaded", function () {
  const btnBuscar = document.getElementById("btn-buscar");

  btnBuscar.addEventListener("click", function () {
    const usuario = document.getElementById("usuario").value.trim();

    if (usuario.length === 0) {
      alert("Digite um usuário do GitHub!");
      return;
    }

    const endpoint = `https://api.github.com/users/${usuario}`;
    buscarUsuario(endpoint);
  });

  function buscarUsuario(endpoint) {
    try {
      fetch(endpoint)
        .then(function (resposta) {
          if (!resposta.ok) {
            throw new Error("Usuário não encontrado!");
          }
          return resposta.json();
        })
        .then(function (json) {
          document.querySelector(".profile-avatar").src = json.avatar_url;
          document.querySelector(".profile-name").textContent = json.name || "(Sem nome)";
          document.querySelector(".profile-username").textContent = "@" + json.login;
          document.getElementById("repos").textContent = json.public_repos;
          document.getElementById("seguidores").textContent = json.followers;
          document.getElementById("seguindo").textContent = json.following;

          const linkPerfil = document.querySelector(".profile-link");
          linkPerfil.href = json.html_url;
          linkPerfil.textContent = "Ver perfil no GitHub";
        })
        .catch(function (erro) {
          alert("Erro: " + erro.message);
        });
    } catch (erro) {
      alert("Erro inesperado: " + erro.message);
    }
  }
});
