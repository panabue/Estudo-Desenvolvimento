# Escreve relações 1-N de memória e prevê 23503/23505, mas trata "chave estrangeira ausente" como 23503

**Domina:** escreveu a versão 1-N sem ajuda e sem erro (`companyId Int` sem `@unique`, `company Company @relation(fields: [companyId], references: [id])`, espelho `events Event[]`). Acertou 4 de 5 previsões, entre elas o `23505` do insert 3 (`companyId` 1 já usado). Ou seja, a falha do record 0005 (comparar só dentro da linha) foi corrigida: agora ele compara o insert com as linhas que já estão na tabela. Contou certo os ids queimados (deu `id 4` ao insert 4). Rodou a primeira migration local e confirmou `23503` nos dois experimentos (`companyId: 999` e apagar uma `Company` que ainda tem evento apontando para ela).

**Erro:** previu `23503` para um insert que **omite** `companyId`. O certo é `23502`: a coluna omitida, sem default, fica NULL; o NOT NULL barra o NULL antes de qualquer outra regra; e uma chave estrangeira NULL nem chega a ser conferida. Ele associou "falta a empresa" a "erro de chave estrangeira". Vale voltar a isso ao ensinar `onDelete: SetNull` e relações opcionais (`companyId Int?`), onde o NULL numa chave estrangeira é justamente o que se quer.

**Extra:** disse que `'Acmee'` seria gravado (correto). Na justificativa, falou de unicidade ("empresas diferentes podem ter o mesmo nome"), mas não citou o ganho principal, que é o banco conferir se a empresa existe. Reforçar isso de passagem.

**Incidente:** ao copiar o contrato da seção 3, apagou o `Book` sem querer, e o `migration plan` pediu para fazer `DROP TABLE`. A lição foi corrigida e o assunto virou explicação: o contrato descreve o banco inteiro. A migration gerada (`20261201T1338_event_company`) está correta: `addRequiredColumnToEmptyTable` (a tabela estava vazia) e a FK `Event_companyId_fkey`. Não tem drop de `Book`.

**Evidência:** `exercises/0003-chave-estrangeira/` e `exercises/playground/migrations/app/20261201T1338_event_company/migration.ts` (2026-12-01).
