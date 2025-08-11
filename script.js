// Spread Operator

//let primeiros = [1, 2, 3];
//let numeros = [4, 5, 10];
//
//let todos = [...primeiros, ...numeros];


//let pessoa= {    nome: "João",
//    idade: 30,
//    cargo: "Desenvolvedor"
//};
//
//let novaPessoa = {  nome: "Maria",
//    ...pessoa, // Spread operator para copiar as propriedades de pessoa
//    cargo: "Gerente", // Sobrescreve a propriedade cargo
//    cidade: "São Paulo",
//    status: "Ativo"
//};
//console.log(novaPessoa);


//function novoUsuario(info) {
//let data={
//    nome: info.nome,
//    idade: info.idade,
//    cargo: info.cargo,
//    cidade: info.cidade,
//    status: info.status
//};
//}
//
//
//novoUsuario({    nome: "João",
//    idade: 30,
//    cargo: "Desenvolvedor",
//    cidade: "São Paulo",
//    status: "Ativo"
//});


//Função anonima

/**
 * () => {
 * () => {
 * 
 * 1- Os parametros são passados dentro dos parênteses
 * 2- O corpo da função é definido entre chaves
 * 3- "seta" é utilizada para definir a função
 */



//includes, startsWith, endsWith
//let texto = "Aprendendo JavaScript com ES6";
//
//console.log(texto.includes("JavaScript")); // true
//console.log(texto.startsWith("Aprendendo")); // true
//console.log(texto.endsWith("ES6")); // true
//
//if (texto.includes("JavaScript")) {
//    console.log("A string contém 'JavaScript'");
//}
//if (texto.startsWith("Aprendendo")) {
//    console.log("A string começa com 'Aprendendo'");
//}
//if (texto.endsWith("ES6")) {
//    console.log("A string termina com 'ES6'");
//}
//// Exemplo de uso com uma função
//function verificarTexto(texto) {    
//    if (texto.includes("JavaScript")) {
//        console.log("A string contém 'JavaScript'");
//    }
//    if (texto.startsWith("Aprendendo")) {
//        console.log("A string começa com 'Aprendendo'");
//    }
//    if (texto.endsWith("ES6")) {
//        console.log("A string termina com 'ES6'");
//    }
//}


//Requisições HTTP com Fetch API

let lista = document.querySelector('#app');
let posts = [];

function nutriApp() {
   console.log('Iniciando NutriApp');
   fetch('https://jsonplaceholder.typicode.com/posts')
       .then(response => {
           if (!response.ok) {
               throw new Error('Erro na requisição: ' + response.status);
           }
           return response.json();
       })
       .then(data => {
           posts = data;
           renderPosts();
       })
       .catch(error => console.error('Erro:', error));
}

function renderPosts() {
    lista.innerHTML = ''; // limpa antes de adicionar
    posts.forEach(post => {
        const div = document.createElement('div');
        div.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
        lista.appendChild(div);
    });
}

nutriApp();


//fetch('https://jsonplaceholder.typicode.com/posts')
//    .then(response => response.json())
//    .then(data => console.log(data))
//    .catch(error => console.error('Erro:', error));
//// Exemplo de requisição POST
//fetch('https://jsonplaceholder.typicode.com/posts', {
//    method: 'POST',
//    headers: {
//        'Content-Type': 'application/json'
//    },
//    body: JSON.stringify({
//        title: 'foo',
//        body: 'bar',
//        userId: 1
//    })
//})
//    .then(response => response.json())
//    .then(data => console.log(data))
//    .catch(error => console.error('Erro:', error)); 
