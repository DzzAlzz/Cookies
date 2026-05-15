const express = require('express');
const session = require('express-session');
const conexion = require('./conexion');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

app.use(session({
    cookie: {
        httpOnly: true,
        sameSite: 'lax'
    },
    secret: 'clave',
    resave: false,
    saveUninitialized: false
}));

app.get('/', (req, res) => {
    res.render('index1');
});

app.post('/login', (req, res) => {

    const usuario = req.body.usuario;
    const password = req.body.password;

    console.log('Intento de inicio de sesión:', usuario);

    const sql = 'SELECT * FROM usuarios WHERE usuario = ? AND password = ?';

    conexion.query(sql, [usuario, password], (error, resultados) => {

        if (error) {
            console.log('Error en la consulta');
            return res.render('index3');
        }

        if (resultados.length > 0) {

            req.session.usuario = usuario;

            console.log('Login correcto');

            res.render('index2', {
                usuario: usuario
            });

        } else {

            console.log('Login incorrecto');

            res.render('index3');
        }

    });

});

app.get('/logout', (req, res) => {

    req.session.destroy(() => {
        res.redirect('/');
    });

});

// Iniciar servidor
app.listen(PORT, () => {
    console.log('Servidor iniciado en http://localhost:' + PORT);
});