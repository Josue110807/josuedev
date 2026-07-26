# JosueDev — Portafolio profesional

Portafolio en Next.js + TypeScript + Tailwind CSS, preparado para desplegarse en Vercel.

## 1. Instalar y ejecutar

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## 2. Personaliza tus datos

Edita `lib/site.ts` y cambia:

- `email`
- `whatsapp` (código de país + número, sin espacios ni `+`)
- `url` cuando tengas la dirección final de Vercel o tu dominio

Ejemplo para El Salvador:

```ts
whatsapp: "50370000000"
```

## 3. Cambia los precios o textos

Los planes, servicios y textos principales están en `app/page.tsx`.

## 4. Demos incluidas

- `/demos/restaurante`
- `/demos/barberia`
- `/demos/clinica`

## 5. Publicar en Vercel

1. Sube el proyecto a GitHub.
2. Entra a Vercel y elige **Add New > Project**.
3. Importa el repositorio.
4. Presiona **Deploy**.

## Comandos útiles

```bash
npm run dev
npm run build
npm run lint
npm start
```
