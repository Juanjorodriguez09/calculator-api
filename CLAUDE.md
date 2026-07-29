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

## Subagents

Definidos en `.claude/agents/`, usados por la Routine nocturna:

- **revisor** — revisa bugs, malas prácticas y violaciones a las convenciones
  de este archivo en los cambios recientes.
- **tester** — corre `npm test` y detecta código nuevo sin cobertura.
- **documentador** — compara el código contra README.md y este archivo,
  reportando desalineaciones.

## Feedback nocturno

Una Routine programada corre cada noche: identifica los cambios del último
día, invoca a `revisor`, `tester` y `documentador` en paralelo sobre esos
cambios, y consolida sus reportes en `feedback.md` (commiteado en una rama
`claude/...`). La sección de abajo carga ese archivo automáticamente.

@feedback.md

<!-- La Routine nocturna sobreescribe feedback.md en cada corrida.
     No editar feedback.md manualmente. -->
