const fs = require('fs')
const hbs = require('hbs')
const express = require('express')
const app = express()


// 1. Configuración de Archivos Estáticos
app.use(express.static('public'))

// 2. Middleware para parsear datos de formularios
app.use(express.urlencoded({ extended: true }))

// 3. Configuración del Motor de Plantillas (HBS)
app.set('view engine', 'hbs')

// 4. Rutas
app.get('/', (req, res) => {
    res.render('home', { title: 'Inicio' });
});

app.get('/register', (req, res) => {
    res.render('register', { title: 'Registro' });
});

app.get('/login', (req, res) => {
    res.render('login', { title: 'Inicio de Sesión' });
});

app.get('/dashboard', (req, res) => {
    const data = JSON.parse(fs.readFileSync('data.json', 'utf8'));
    res.render('dashboard', { title: 'Dashboard', boards: data.boards });
});

app.post('/nueva-tarjeta', (req, res) => {
    const { listId, title, description } = req.body;
    const data = JSON.parse(fs.readFileSync('data.json', 'utf8'));
    // Asumiendo un solo board
    const board = data.boards[0];
    const list = board.lists.find(l => l.id == listId);
    if (list) {
        const newId = list.cards.length > 0 ? Math.max(...list.cards.map(c => c.id)) + 1 : 1;
        list.cards.push({ id: newId, title, description });
        fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
    }
    res.redirect('/dashboard');
});

// Para register y login, solo render
app.post('/register', (req, res) => {
    // Simular registro
    res.redirect('/login');
});

app.post('/login', (req, res) => {
    // Simular login
    res.redirect('/dashboard');
});

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})