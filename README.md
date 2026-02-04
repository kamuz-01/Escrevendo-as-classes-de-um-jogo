# 🎮 Criação de Classes de um Jogo

## 📌 Descrição

Este projeto consiste na criação das **classes básicas de um jogo de aventura**, utilizando **JavaScript puro**, com o objetivo de praticar conceitos fundamentais de **programação orientada a objetos (POO)** aliados à lógica de programação.

A aplicação modela um **herói genérico**, capaz de realizar ataques diferentes de acordo com o seu tipo, exibindo mensagens padronizadas no console.

---

## 🎯 Objetivo

Criar uma classe genérica que represente um herói de uma aventura, contendo:

### Propriedades

* `nome`
* `idade`
* `tipo` (ex: guerreiro, mago, monge, ninja)

### Método

* `atacar()`

O método `atacar()` deve exibir a mensagem:

```
o {tipo} atacou usando {ataque}
```

Onde o tipo de ataque varia conforme o tipo do herói.

---

## 🧠 Regras de Ataque

| Tipo      | Ataque exibido      |
| --------- | ------------------- |
| mago      | usou magia          |
| guerreiro | usou espada         |
| monge     | usou artes marciais |
| ninja     | usou shuriken       |

---

## 🛠️ Conceitos Utilizados

O projeto utiliza exclusivamente **JavaScript puro**, contemplando:

* ✔ Variáveis
* ✔ Operadores
* ✔ Estruturas de decisão (`switch`)
* ✔ Funções (métodos de classe)
* ✔ **Classes e Objetos**
* ✔ **Laços de repetição** (`for`)
* ✔ Arrays e objetos simples

---

## 🔁 Execução com Múltiplos Heróis

O código cria uma lista de heróis e executa o método `atacar()` para cada um deles, simulando múltiplos personagens em ação.

---

## ▶️ Execução do Projeto

### Pré-requisitos

* Node.js (opcional) ou navegador com console JavaScript

### Executar com Node.js

```bash
node script.js
```

### Executar no navegador

1. Abra o console do navegador
2. Cole o código
3. Observe a saída no console

---

## 🖨️ Exemplo de Saída

```text
o guerreiro atacou usando espada
o mago atacou usando magia
o monge atacou usando artes marciais
o ninja atacou usando shuriken
```

---

## 📁 Estrutura do Projeto

```text
📦 classes-jogo
 ┣ 📄 script.js
 ┗ 📄 README.md
```

---

## 📌 Observações Técnicas

* O comportamento do ataque é definido através de uma estrutura `switch`
* A classe `Heroi` é genérica e reutilizável
* Não são utilizadas bibliotecas externas ou frameworks
* O foco do desafio é **clareza, lógica e organização do código**
