const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.engine('pug', require('pug').__express);
app.engine('hbs', require('hbs').__express);
app.engine('ejs', require('ejs').__express);

app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

const mensaje = 'Bienvenidos a los motores de plantilla';

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Motores de plantilla</title>
        <link rel="stylesheet" href="/styles.css">
      </head>
      <body>
        <main class="card">
          <h1>Motores de plantilla</h1>
          <p>Elige un motor para ver el mensaje renderizado:</p>
          <ul>
            <li><a href="/pug">Pug</a></li>
            <li><a href="/hbs">Handlebars (HBS)</a></li>
            <li><a href="/ejs">EJS</a></li>
          </ul>
        </main>
      </body>
    </html>
  `);
});

app.get('/pug', (req, res) => {
  res.render('pug/index.pug', { mensaje, motor: 'Pug' });
});

app.get('/hbs', (req, res) => {
  res.render('hbs/index.hbs', { mensaje, motor: 'Handlebars (HBS)' });
});

app.get('/ejs', (req, res) => {
  res.render('ejs/index.ejs', { mensaje, motor: 'EJS' });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
