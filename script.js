function consultar() {
    const id = document.getElementById("id").value;
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(dados => {
        document.getElementById("resultado").innerHTML =
          `<h2>ID digitado: ${id}</h2>
           <p><strong>Título:</strong> ${dados.title}</p>
           <p><strong>Dados:</strong> ${dados.body}</p>`;
  })
}