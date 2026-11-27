# ANOTAÇÕES PESSOAIS

## Configurar o Playground:

No outro computador:

1. Confira o Node: node -v precisa mostrar 22.18 ou mais.
2. Baixe o repositório (git clone na primeira vez, git pull nas seguintes) e entre na pasta do playground:
   cd modules\prisma\exercises\playground
3. Instale as dependências:
   npm install
   A pasta node_modules/ também não vai pelo git. O npm install a recria a partir do package-lock.json, com as mesmas versões exatas.
4. Crie o .env à mão, na pasta do playground, com a mesma linha do outro computador:
   DATABASE_URL="postgres://..."
5. Rode npx prisma contract emit (por garantia, para gerar os tipos) e depois npx tsx index.ts.

Não rode npx prisma db init. Ele serve para preparar um banco novo, e este já tem as tabelas e a assinatura do contrato. Os dois computadores agora usam o mesmo banco: um evento criado num aparece no outro.

## Rodar o Playground:

de dentro do playground:
npx tsx index.ts

## Proxima aula:

/teach next lesson for Prisma

## Resolver Banco Temporario excluído:

(2 minutos), de dentro do playground:

1. Apague as duas linhas antigas do .env (DATABASE_URL e CLAIM_URL). Se você não apagar, o próximo comando acrescenta linhas novas embaixo e o arquivo fica com duas DATABASE_URL.
2. Crie um banco novo:
   npx create-db@latest --env .env
3. Crie as tabelas nele:
   npx prisma db init
4. Rode o script de novo:
   npx tsx index.ts
