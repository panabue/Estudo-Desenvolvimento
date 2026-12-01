-- Lição 3: preveja antes de conferir no simulador.
-- Contrato: Event.companyId Int @unique, ligado a Company.id (relação 1-1).
-- A tabela "Company" já tem estas linhas:
--   id | name | state
--    1 | Acme | SP
--    2 | Beta | RJ
--    3 | Acme | MG
-- A tabela "Event" começa VAZIA (e a sequência do id começa em 1).
-- Abaixo de cada insert, escreva: gravado (com o id) ou erro (com o código).

-- 1
INSERT INTO "Event" ("name", "date", "theme", "minutes", "companyId")
VALUES ('Tech Day', '2026-12-05 19:00-03:00', 'Web', 90, 1);
-- previsão: gravado (id 1).

-- 2
INSERT INTO "Event" ("name", "date", "theme", "minutes", "companyId")
VALUES ('Dev Day', '2026-12-06 19:00-03:00', 'Web', 60, 4);
-- previsão: erro (23503).

-- 3
INSERT INTO "Event" ("name", "date", "theme", "minutes", "companyId")
VALUES ('Web Summit', '2026-12-07 19:00-03:00', 'Web', 120, 1);
-- previsão: erro (23505).

-- 4
INSERT INTO "Event" ("name", "date", "theme", "minutes", "companyId")
VALUES ('Data Day', '2026-12-08 19:00-03:00', 'Dados', 90, 3);
-- previsão: gravado (id 4).

-- 5
INSERT INTO "Event" ("name", "date", "theme", "minutes")
VALUES ('AI Day', '2026-12-09 19:00-03:00', 'IA', 45);
-- previsão: erro (23503).

-- Extra: no contrato ANTIGO (company String @unique), o insert abaixo seria
-- gravado ou daria erro? O que isso diz sobre guardar o nome em vez do id?
--   INSERT INTO "Event" (..., "company") VALUES (..., 'Acmee');
-- resposta: Seria gravado. Gravar com o id é mais seguro pois mantem a prpriedade de unicidade, diferente do nome (diferentes empresas podem usar o mesmo nome).

-- Prática local (opcional): qual sqlState apareceu com companyId: 999?
-- E com as linhas de deleteAll() invertidas?
-- resposta: 23503 nos dois casos.
