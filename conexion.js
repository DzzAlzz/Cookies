const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'actcookies'
});

conexion.connect((error) => {
    if (error) {
        console.log('Error al conectar a la base de datos');
        return;
    }

    console.log('Conexión exitosa a actcookies');
});

module.exports = conexion;