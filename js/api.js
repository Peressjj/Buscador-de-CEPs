console.log("api.js conectado!")

export async function buscarCep(cep) {
   const url = `https://viacep.com.br/ws/${cep}/json/`
   const resposta = await fetch(url)
   const dados = await resposta.json()
   return dados
}