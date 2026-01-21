const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Session Setup
app.use(session({
    secret: 'aysmed-secret-key',
    resave: false,
    saveUninitialized: true
}));

// Veritabanı Bağlantısı
const db = new sqlite3.Database('./aysmed.db', (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('SQLite veritabanına bağlanıldı.');
        createTables();
    }
});

// Tablo Oluşturma
function createTables() {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT,
        email TEXT UNIQUE,
        password TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
}

// ROUTING (Yönlendirmeler)

// Anasayfa
app.get('/', (req, res) => {
    res.render('index', { user: req.session.user });
});

app.get('/index.html', (req, res) => {
    res.redirect('/');
});


// Diğer Sayfalar
app.get('/hastanelerimiz', (req, res) => {
    res.render('hastanelerimiz', { user: req.session.user });
});
app.get('/hastanelerimiz.html', (req, res) => { res.redirect('/hastanelerimiz'); });

app.get('/tibbibirimler', (req, res) => {
    res.render('tibbibirimler', { user: req.session.user });
});
app.get('/tibbibirimler.html', (req, res) => { res.redirect('/tibbibirimler'); });


app.get('/doktorlarimiz', (req, res) => {
    res.render('doktorlarimiz', { user: req.session.user });
});
app.get('/doktorlarimiz.html', (req, res) => { res.redirect('/doktorlarimiz'); });


app.get('/kurumsal', (req, res) => {
    res.render('kurumsal', { user: req.session.user });
});
app.get('/kurumsal.html', (req, res) => { res.redirect('/kurumsal'); });


app.get('/hastarehberi', (req, res) => {
    res.render('hastarehberi', { user: req.session.user });
});
app.get('/hastarehberi.html', (req, res) => { res.redirect('/hastarehberi'); });


// Giriş & Kayıt
app.get('/giris', (req, res) => {
    res.render('giris', { user: req.session.user, error: null });
});

app.post('/giris', (req, res) => {
    const { email, password } = req.body;
    db.get('SELECT * FROM users WHERE email = ? AND password = ?', [email, password], (err, row) => {
        if (err) {
            return res.render('giris', { user: null, error: 'Bir hata oluştu.' });
        }
        if (row) {
            req.session.user = row;
            res.redirect('/');
        } else {
            res.render('giris', { user: null, error: 'E-posta veya şifre hatalı.' });
        }
    });
});

app.get('/kayit', (req, res) => {
    res.render('kayit', { user: req.session.user, error: null, success: null });
});

app.post('/kayit', (req, res) => {
    const { username, email, password } = req.body;
    db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, password], (err) => {
        if (err) {
            if (err.message.includes('UNIQUE')) {
                return res.render('kayit', { user: null, error: 'Bu e-posta adresi zaten kayıtlı.', success: null });
            }
            return res.render('kayit', { user: null, error: 'Bir hata oluştu.', success: null });
        }
        res.render('kayit', { user: null, error: null, success: 'Başarıyla kayıt oldunuz. Giriş yapabilirsiniz.' });
    });
});

app.get('/cikis', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Server Başlat
app.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor...`);
});
