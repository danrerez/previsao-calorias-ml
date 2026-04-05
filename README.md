# Previsão de Calorias com Inteligência Artificial

Este é um projeto acadêmico desenvolvido para o curso de **Sistemas de Informação** da UMC. A aplicação web utiliza Inteligência Artificial para prever o gasto calórico com base no tempo de exercício físico.

---

## 🎯 Objetivo do Projeto

O objetivo principal desta atividade foi adaptar e implementar um modelo de aprendizado de máquina (*Machine Learning*) que roda diretamente no navegador. O projeto demonstra na prática as etapas de criação, compilação, treinamento e execução de uma rede neural simples.

---

## 💻 Tecnologias Utilizadas

* **HTML5:** Estrutura da página.
* **CSS3:** Estilização da interface, garantindo um layout limpo e responsivo.
* **JavaScript:** Lógica de interação com o usuário.
* **TensorFlow.js:** Biblioteca principal responsável por criar a rede neural e realizar o treinamento do modelo de IA.

---

## ⚙️ Como Funciona

O modelo de Inteligência Artificial foi treinado com uma base de dados que estabelece uma relação constante de gasto calórico (média de **10 kcal queimadas por minuto** de exercício). O usuário insere o tempo de atividade física e a rede neural processa essa entrada, prevendo as calorias correspondentes. 

Para evitar o erro de explosão de gradiente (NaN) comum em números maiores, a taxa de aprendizado do otimizador foi ajustada tecnicamente no código.

---

## 🚀 Como Executar

1. Acesse a aplicação online através do link: `https://danrerez.github.io/previsao-calorias-ml/`
2. No campo de texto, insira a quantidade de minutos de exercício.
3. Clique no botão **Treinar e Prever**.
4. Aguarde a mensagem de status indicando que a IA foi treinada.
5. O resultado arredondado das calorias previstas aparecerá logo abaixo.

---

## 📁 Estrutura de Arquivos

* `index.html`: Contém a estrutura principal da interface.
* `style.css`: Contém o design da aplicação (layout centralizado, botões interativos e tipografia).
* `script.js`: Contém toda a lógica do TensorFlow.js, incluindo a definição do modelo Sequential, os dados de entrada/saída para treinamento e a função de previsão.
