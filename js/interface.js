console.log("interface.js conectado!")

import { carregarHistorico } from "./historico.js"

const historicoDiv = document.getElementById("historico")

export function mostrarResultado(dados, destino) {
   const resultado = document.createElement("div")
   resultado.className = "resultado"
   resultado.innerHTML = `
      <ul>
         <li>CEP: ${dados.cep}</li>
         <li>Logradouro: ${dados.logradouro}</li>
         <li>Complemento: ${dados.complemento}</li>
         <li>Bairro: ${dados.bairro}</li>
         <li>Cidade: ${dados.localidade}</li>
         <li>UF: ${dados.uf}</li>
         <li>Estado: ${dados.estado}</li>
         <li>IBGE: ${dados.ibge}</li>
         <li>DDD: ${dados.ddd}</li>
         <li>SIAFI: ${dados.siafi}</li>
      </ul>
   `
   destino.appendChild(resultado)
}

export function mostrarHistorico() {
   const historico = carregarHistorico()
   historicoDiv.innerHTML = ""

   if (historico.length === 0) {
      historicoDiv.textContent = "Nenhuma busca ainda."
      return
   }

   historico.reverse()
   historico.forEach((dados) => mostrarResultado(dados, historicoDiv))
}