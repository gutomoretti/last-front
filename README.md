# Lastlink Frontend

Frontend em Angular + TailwindCSS para consumir a API de produtos fornecida no desafio.

## Requisitos

- Node.js 18+ e npm
- Angular CLI (`npm install -g @angular/cli`) opcional, já que é possível utilizar `npx`

## Configuração

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Ajuste a URL da API caso seja necessário editando `src/environments/environment.ts`.

## Scripts principais

- `npm start`: inicia o servidor de desenvolvimento em `http://localhost:4200/` e proxy dos requests diretamente para `https://localhost:7046/products`.
- `npm run build`: gera o bundle de produção em `dist/lastlink-front`.
- `npm test`: executa os testes unitários com Karma + Jasmine.

## Funcionalidades

- Listagem de produtos diretamente da API (`GET /products`).
- Formulário para criar novos produtos (`POST /products`).
- Remoção rápida de um produto (`DELETE /products/{id}`) para facilitar o CRUD simples.
- Interface responsiva construída com TailwindCSS, incluindo estados de loading/erro.

## Estrutura

- `src/app/services/product.service.ts`: encapsula as chamadas HTTP.
- `src/app/app.component.*`: tela única com formulário e tabela de listagem.
- `tailwind.config.js` e `postcss.config.js`: configuração do Tailwind.

## Execução

1. Certifique-se que a API .NET esteja rodando em `https://localhost:7046` (ou atualize o `environment`).
2. `npm start`
3. Acesse `http://localhost:4200` e utilize o formulário para cadastrar itens.

## Observações

- Os estilos utilizam apenas utilitários do Tailwind, não havendo CSS adicional complexo.
- O projeto está pronto para ser dockerizado ou integrado ao pipeline solicitado; basta reutilizar o mesmo comando usado normalmente pelo Angular CLI.
