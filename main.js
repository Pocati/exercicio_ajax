$(document).ready(function () {
    $('#cep').mask('00000-000')

    $('#btn-buscar-cep').click(function () {
        const cep = $('#cep').val()
        const endpoint = `https://viacep.com.br/ws/${cep}/json/`
        const botao = $(this)

        $(botao).find('i').addClass('d-none')
        $(botao).find('span').removeClass('d-none')

        buscarCep(endpoint, botao)
    })

    function buscarCep(endpoint, botao) {
        try {
            fetch(endpoint)
                .then(function (resposta) {
                    if (!resposta.ok) {
                        throw new Error('Erro na requisição')
                    }
                    return resposta.json()
                })
                .then(function (json) {
                    if (json.erro) {
                        throw new Error('CEP não encontrado')
                    }

                    const logradouro = json.logradouro
                    const bairro = json.bairro
                    const cidade = json.localidade
                    const estado = json.uf
                    const endereco = `${logradouro}, ${bairro}, ${cidade}, ${estado}`

                    $('#endereco').val(endereco)
                })
                .catch(function (erro) {
                    alert('O cep está errado ou incompleto')
                })
                .finally(function () {
                    setTimeout(function () {
                        $(botao).find('i').removeClass('d-none')
                        $(botao).find('span').addClass('d-none')
                    }, 1000)
                })
        } catch (erro) {
            alert('Erro inesperado: ' + erro.message)
        }
    }

    $('#formulario').submit(function (evento) {
        evento.preventDefault()

        try {
            if ($('#nome').val().length === 0) {
                throw new Error('Digite o nome')
            }

            alert('Formulário enviado com sucesso!')
            this.submit()

        } catch (erro) {
            alert(erro.message)
        }
    })
})
