# 🛒 Shopee Cart Simulation - MVP Architecture

Desafio de projeto focado na recriação e aprimoramento da lógica do carrinho de compras da plataforma Shopee. O projeto original, desenvolvido em JavaScript funcional, foi totalmente refatorado utilizando **TypeScript** e padronizado sob uma **Arquitetura em Camadas (MVP/MVC)** para garantir escalabilidade, tipagem estrita e desacoplamento de código.

---

## 📌 Origem do Projeto

Este projeto foi construído como parte de um desafio prático na plataforma **Digital Innovation One (DIO)**. 
O escopo base original da aplicação foi obtido a partir do repositório da formação:
🔗 [Formação Node.js - Projeto Shopee Cart](https://github.com/digitalinnovationone/formacao-nodejs)

---

## 🏗️ Arquitetura do Sistema

Para elevar o nível da aplicação e seguir as boas práticas do mercado, o projeto foi reestruturado seguindo uma divisão clara de responsabilidades:

```text
src/
├── models/         # Definição e tipagem estrita das estruturas de dados (Interfaces).
├── services/       # Camada isolada contendo as regras de negócio puras (Casos de uso).
├── controllers/    # Maestro do fluxo, orquestrando as requisições e a apresentação de dados.
├── routes/         # Simulação de endpoints/gatilhos da API para disparar ações do carrinho.
└── index.ts        # Ponto de entrada limpo para inicialização da aplicação.

```

### 🛡️ Tratamento Estrito de Tipos

Graças à configuração rigorosa do TypeScript (`strict: true` e `noUncheckedIndexedAccess: true`), a aplicação conta com **Type Guards** que eliminam qualquer risco de falhas por valores `undefined` ao manipular itens e arrays em memória, blindando o ecossistema contra erros em tempo de execução.

---

## 🛠️ Tecnologias e Configurações

* **Linguagem:** TypeScript (Configuração moderna voltada para ambientes Node.js rígidos).
* **Módulos Nativos:** ES Modules (`"type": "module"` via `package.json` e módulo de resolução `nodenext`).
* **Execução:** Configurado nativamente com **`tsx`** (TypeScript Execute) para mitigar incompatibilidades de extensões `.ts` no ecossistema atual do Node.js.
* **Sintaxe Rigorosa:** Uso obrigatório de imports explícitos com extensão `.js` e diretivas `import type` para otimização em tempo de compilação (`verbatimModuleSyntax`).

---

## 🚀 Funcionalidades Implementadas

* **Módulo de Itens:** Criação dinâmica com cálculo automático e encapsulado de subtotal (`preco * quantidade`).
* **Módulo do Carrinho:**
* Adição fluida de itens à lista do utilizador.
* Cálculo em tempo real do valor total bruto do carrinho (`reduce` seguro).
* Remoção inteligente de quantidades (se o item atingir `quantity === 1`, ele é expurgado automaticamente do carrinho).
* Eliminação completa de um produto da lista através do nome.
* Visualização organizada e formatada de todas as operações no terminal.



---

## 🏃 Como Instalar e Rodar o Projeto

1. Certifique-se de ter o **Node.js** instalado na sua máquina.
2. Instale todas as dependências de desenvolvimento (incluindo o motor `tsx` e as definições `@types/node`):
```bash
npm install

```


3. Execute o script de inicialização para ver a simulação completa das rotas do carrinho operando em tempo real:
```bash
npm start

```


4. (Opcional) Para compilar o projeto gerando os arquivos de distribuição JavaScript pura na pasta `./dist`:
```bash
npm run build

```

