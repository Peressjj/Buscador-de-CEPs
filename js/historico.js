console.log("historico.js conectado!")

export function carregarHistorico() {
   return JSON.parse(localStorage.getItem("historico")) || []
}

export function salvarNoHistorico(dados) {
   const historico = carregarHistorico()
   historico.push(dados)
   localStorage.setItem("historico", JSON.stringify(historico))
}