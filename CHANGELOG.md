# Changelog

> Atualizado automaticamente pelo Marisa Engineering Agent.

## 2026-06-02 — feat(triage): implement POST /triage/specialist with ranking service and JWT auth

**História:** Criar uma rota POST /triage/specialist que recebe um texto de diagnóstico (string) e retorna uma lista de especialistas ordenada por prioridade. Regra: quando o texto contiver a palavra "diabetes", o algoritmo de scoring deve elevar a pontuação de oftalmologistas com especialização em retina para o topo da lista, rebaixando generalistas. Nenhum dado é persistido — a rota processa o texto em memória e retorna o array de especialistas ranqueados.
**Resumo:** Implemented POST /triage/specialist route with specialist ranking and JWT authentication.
**Arquivos:** src/services/specialistRankingService.ts, src/routes/triage.ts, src/tests/triage.test.ts, src/triage/triage.module.ts, src/auth/jwt-auth.guard.ts, package.json, tsconfig.json
**Decisões:** Used NestJS for structuring the application with modules, controllers, and services. Implemented JWT authentication and rate limiting as middleware. Followed Clean Architecture principles to separate concerns.
