let form = document.getElementById("newsletterForm")
let lista = document.getElementById("listaUsuarios")

// cria uma lista vazia que vai guardar os usuários que se cadastram
let usuarios = []

function salvar() {
    // converte o array(armazena múltiplos valores em uma única váriavel) usuarios em texto (JSON) e guarda no navegador
  localStorage.setItem("usuariosNewsletter", JSON.stringify(usuarios))
}

function carregar() {
  // pega oq está salvo no localStorage
  let dados = localStorage.getItem("usuariosNewsletter")
   // se tiver algo salvo (não for nulo(null)), transforma o texto de volta em array
  if (dados != null) {
    usuarios = JSON.parse(dados)
  }
    // Depois que carrega os dados, mostra eles na tela
  mostrar()
}

function mostrar() {
  // limpa a lista pra não duplicar os nomes
  lista.innerHTML = ""

  // se não tiver ninguém cadastrado mostra uma mensagem
  if (usuarios.length == 0) {
    lista.innerHTML = "<p>Nenhum usuário cadastrado ainda.</p>"
  } else {
    // se tiver usuários, percorre o array e mostra cada um
    usuarios.forEach(u => {
      // cria um elemento <p>(parágrafo) para cada usuário
      let p = document.createElement("p")
      // o texto dentro do <p> mostra os dados inseridos
      p.textContent = u.nome + " - " + u.email + " - " + u.frequencia
      // coloca o parágrafo(p) dentro da lista (div com id="listaUsuarios")
      lista.appendChild(p)
    })
  }
}

if (form) {
  form.addEventListener("submit", function(e) {
    // impede que a página recarregue automaticamente
    e.preventDefault()

    // pega o que o usuário informou no formulário
    let nome = document.getElementById("name").value
    let email = document.getElementById("email").value
    let frequencia = document.getElementById("frequencia").value

    // se algum campo estiver vazio não permite o cadastro
    if (nome == "" || email == "") {
    } else {

    // cria um novo objeto com os dados digitados
      let novo = {
        nome: nome,
        email: email,
        frequencia: frequencia
      }

      // adiciona o novo usuário dentro do array "usuarios"
      usuarios.push(novo)
      // salva tudo no localStorage
      salvar()
     // atualiza a lista de usuários mostrada na tela
      mostrar()
     // limpa os campos do formulário
      form.reset()
    }
  })
}

//se já houver usúarios cadastrados eles aparecem automaticamente
document.addEventListener("DOMContentLoaded", carregar)
    
    
    
    
    
    
    
    
    
    
    
    
    