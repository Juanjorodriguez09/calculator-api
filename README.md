# Calculator API

API mínima en [NestJS](https://nestjs.com) + TypeScript con 4 endpoints de
calculadora. Proyecto de práctica para aprender el flujo de automatización de
Claude Code (subagents, Routines nocturnas, memoria persistente vía
`CLAUDE.md`) antes de aplicarlo al proyecto real de MiComercio Chat. No es un
proyecto productivo.

## Endpoints

Todos son `GET /calculator/<operacion>?a=<numero>&b=<numero>`:

- `GET /calculator/sumar?a=2&b=3`
- `GET /calculator/restar?a=5&b=3`
- `GET /calculator/multiplicar?a=4&b=3`
- `GET /calculator/dividir?a=10&b=2` (división entre cero devuelve `400 Bad Request`)

## Instalación

```bash
npm install
```

## Correr el proyecto

```bash
npm run start        # producción
npm run start:dev    # modo watch
```

## Tests

```bash
npm run test         # unitarios
npm run test:e2e     # end-to-end
npm run test:cov     # cobertura
```

## Automatización con Claude Code

Este repo tiene tres subagents en `.claude/agents/` (`revisor`, `tester`,
`documentador`) y una Routine programada que corre cada noche, los invoca en
paralelo sobre los cambios recientes, y sube el resultado consolidado como
`feedback.md` en una rama `claude/...`. Ver `CLAUDE.md` para el detalle
completo del flujo.
