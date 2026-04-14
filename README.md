# Motores de plantilla (Pug, HBS, EJS)

Demo de una app Express que renderiza el mensaje **"Bienvenidos a los motores de plantilla"** con tres motores distintos.

## Ejecutar en local

```bash
npm install
npm start
```

Abrir `http://localhost:3000` y navegar a `/pug`, `/hbs`, `/ejs`.

## Despliegue en Render.com (gratis)

1. Subir el proyecto a GitHub:
   ```bash
   cd motores-plantilla
   git init
   git add .
   git commit -m "Demo motores de plantilla"
   git branch -M main
   git remote add origin https://github.com/<usuario>/motores-plantilla.git
   git push -u origin main
   ```
2. Entrar a <https://render.com> → **New → Web Service** → conectar el repo.
3. Configurar:
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Render asigna una URL pública tipo `https://motores-plantilla.onrender.com`.

## Rutas

| Ruta   | Motor            |
| ------ | ---------------- |
| `/`    | Índice (HTML)    |
| `/pug` | Pug              |
| `/hbs` | Handlebars (HBS) |
| `/ejs` | EJS              |
