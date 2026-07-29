# Calculator API

API mínima en NestJS + TypeScript con 4 endpoints (sumar, restar, multiplicar,
dividir). Proyecto de práctica para aprender el flujo de automatización de
Claude Code (subagents, Routines, memoria persistente) antes de aplicarlo al
proyecto real de MiComercio Chat. No es un proyecto productivo.

## Convenciones de código

- Un módulo por dominio (ej. `calculator/`), con controller, service y sus
  `.spec.ts` en la misma carpeta.
- Endpoints tipo `GET /calculator/:operacion` con parámetros `a` y `b` por
  query string, validados con `ParseFloatPipe`.
- Errores de negocio (ej. división entre cero) se lanzan como
  `BadRequestException`, no se devuelven como valores mágicos.
- Cada servicio nuevo debe tener test unitario cubriendo el caso feliz y los
  casos de error conocidos.
- Idioma: nombres de dominio (sumar, restar, etc.) en español; código y
  identificadores técnicos en inglés/estándar de NestJS.

## Feedback nocturno

@feedback.md

<!-- La Routine nocturna sobreescribe feedback.md en cada corrida.
     No editar feedback.md manualmente. -->
