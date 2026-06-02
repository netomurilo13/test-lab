# Changelog

> Atualizado automaticamente pelo Marisa Engineering Agent.

## 2026-06-02 — feat(core): implement CPF validation and expose validation route

**História:** Quero implementar uma funcao que valida o cpf de uma pessoa ai ele tem que expor uma rota para que eu passee o cpf e ele me retorna um boolenao dizendo se o cf existe ou nao 
**Resumo:** Implemented CPF validation function and exposed a route for validation.
**Arquivos:** package.json, tsconfig.json, src/utils/cpfValidator.ts, src/routes/cpfValidation.ts, src/middleware/security.ts
**Decisões:** Used TypeScript for type safety and Express for routing. Implemented input sanitization middleware.
