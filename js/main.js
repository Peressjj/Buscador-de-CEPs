console.log("main.js conectado!")

import { buscarCep } from "./api.js"
import { salvarNoHistorico } from "./historico.js"
import { mostrarResultado, mostrarHistorico } from "./interface.js"

const input = document.getElementById("input_bar")
const botao = document.querySelector(".search_button")
const resultadoAtual = document.getElementById("resultado_atual")

botao.addEventListener("click", async () => {
   const cep = input.value.replace(/\D/g, "")

   if (cep.length !== 8) {
      resultadoAtual.textContent = "Digite um CEP com 8 números."
      return
   }

   try {
      const dados = await buscarCep(cep)

      if (dados.erro) {
         resultadoAtual.textContent = "CEP não encontrado."
         return
      }

      resultadoAtual.innerHTML = ""
      mostrarResultado(dados, resultadoAtual)

      salvarNoHistorico(dados)
      mostrarHistorico()
   } catch (erro) {
      resultadoAtual.textContent = "Erro ao buscar. Verifique sua conexão."
   }
})

mostrarHistorico()