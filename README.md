# AI Post Generator

Generador de posts para redes sociales con IA. Describes una idea, eliges la plataforma (LinkedIn, X, Instagram o Facebook), el tono y la extensión, y obtienes un texto adaptado a esa red, con hashtags y control del límite de caracteres.

Es un proyecto de muestra open source: una app Next.js que llama a un modelo de lenguaje **desde el servidor**, valida entradas y salidas con Zod y presenta el resultado listo para publicar.

<!-- Captura: agrega aquí una imagen en docs/screenshot.png -->
<!-- ![Captura de AI Post Generator](docs/screenshot.png) -->

## Funcionalidades

- **Cuatro plataformas** con reglas propias: gancho y párrafos cortos en LinkedIn, 280 caracteres en X, caption cercano en Instagram, tono conversacional en Facebook.
- **Tono, extensión y público objetivo** configurables; emojis y hashtags opcionales.
- **Vista previa** tipo publicación con medidor de caracteres según el límite de cada red.
- **Copiar, descargar (.txt) y generar otra versión** con un clic; cada hashtag se copia por separado.
- **Historial local** de los últimos 10 posts (`localStorage`), sincronizado entre pestañas.
- **Modo claro y oscuro** sin parpadeo al cargar.
- **API segura**: la key nunca llega al navegador, validación con Zod, salida JSON estructurada del modelo, timeout y límite de pedidos por IP.

## Stack

| Capa | Tecnología |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Route Handlers) + React 19 |
| UI | [Material UI 9](https://mui.com) + Emotion, variables CSS para los temas |
| Formularios | React Hook Form + Zod (el mismo esquema valida en cliente y servidor) |
| IA | [Groq](https://groq.com) con `llama-3.3-70b-versatile` (API compatible con OpenAI) |
| Lenguaje | TypeScript estricto, ESLint |

## Cómo funciona

```
Navegador                         Servidor (Next.js)                    Groq
─────────                         ──────────────────                    ────
GeneratorForm ── POST /api/generate-post ──▶ route.ts
 (zod en cliente)                     ├─ límite de pedidos por IP
                                      ├─ zod: valida el cuerpo
                                      ├─ postPrompts: arma el prompt ──▶ chat/completions
                                      │                                  (modo JSON)
                                      └─ zod: valida la respuesta ◀──── { content, hashtags }
PostPreview ◀── { id, content, hashtags, input, generatedAt }
```

## Empezar

Requisitos: Node.js 20.9 o superior y una API key gratuita de Groq ([console.groq.com/keys](https://console.groq.com/keys)).

```bash
git clone https://github.com/maurolores92/ai-post-generator.git
cd ai-post-generator
npm install
cp .env.example .env.local   # y completa GROQ_API_KEY
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Variables de entorno

| Variable | Obligatoria | Descripción |
| --- | --- | --- |
| `GROQ_API_KEY` | Sí | API key de Groq. Solo se lee en el servidor. |
| `GROQ_MODEL` | No | Modelo a usar. Por defecto `llama-3.3-70b-versatile`. |
| `RATE_LIMIT_PER_MINUTE` | No | Generaciones permitidas por IP y por minuto. Por defecto `10`. |

### Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Chequeo de tipos con TypeScript |

## Estructura

```
src/
├── app/
│   ├── api/generate-post/route.ts   # Endpoint: límite, validación y errores
│   ├── about/page.tsx
│   ├── layout.tsx                   # Tema, fuente, metadatos
│   └── page.tsx
├── features/
│   ├── landing/                     # Hero y "Cómo funciona"
│   └── post-generator/
│       ├── components/              # Formulario, vista previa, historial
│       ├── hooks/                   # useGeneratePost, usePostHistory
│       ├── constants.ts             # Plataformas, tonos y extensiones
│       └── schema.ts                # Esquemas Zod y tipos compartidos
├── lib/
│   ├── ai/                          # Cliente de Groq, prompts y parseo
│   ├── env.ts                       # Variables de entorno validadas
│   └── rateLimit.ts
├── components/layout/               # Navbar, Footer, selector de tema
└── theme/                           # Tema MUI claro y oscuro
```

## Despliegue

Funciona en cualquier plataforma que ejecute Next.js (por ejemplo Vercel): define `GROQ_API_KEY` en las variables de entorno del proyecto.

El límite de pedidos se guarda en memoria, por lo que en entornos serverless cada instancia lleva su propia cuenta. Para un límite global estricto conviene un almacenamiento compartido como Redis.

## Licencia

[MIT](LICENSE) © Mauricio Lores · [codewithmauricio.tech](https://codewithmauricio.tech)
