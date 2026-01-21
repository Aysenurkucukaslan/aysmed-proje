const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0'; // Koyeb gibi platformlar için dış dünyaya açık olmalı

// Middleware(Ara Katmanlar)
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Session Setup(Oturum Yapılandırması)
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
        // HATA KONTROLÜ:Veritabanı hataları için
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
        // HATA KONTROLÜ: Kayıt sırasında hata oluşan hatalar için
        if (err) {
            if (err.message.includes('UNIQUE')) {
                return res.render('kayit', { user: null, error: 'Bu e-posta adresi zaten kayıtlı.', success: null });
            }
            console.error('Kayıt Hatası:', err.message);
            return res.render('kayit', { user: null, error: 'Bir hata oluştu.', success: null });
        }
        res.render('kayit', { user: null, error: null, success: 'Başarıyla kayıt oldunuz. Giriş yapabilirsiniz.' });
    });
});

// --- CRUD İŞLEMİ (Update/Delete) ---

// Profil Sayfası (Read)
app.get('/profil', (req, res) => {
    // GÜVENLİK HATA KONTROLÜ:
    if (!req.session.user) return res.redirect('/giris');
    res.render('profil', { user: req.session.user, error: null, success: null });
});

// Profil Güncelleme (Update)
app.post('/profil-guncelle', (req, res) => {
    if (!req.session.user) return res.redirect('/giris');
    const { username, password } = req.body;
    const userId = req.session.user.id;

    db.run('UPDATE users SET username = ?, password = ? WHERE id = ?', [username, password, userId], (err) => {
        if (err) {
            return res.render('profil', { user: req.session.user, error: 'Güncelleme sırasında bir hata oluştu.', success: null });
        }
        // Session'ı güncelle
        req.session.user.username = username;
        req.session.user.password = password;
        res.render('profil', { user: req.session.user, error: null, success: 'Profiliniz başarıyla güncellendi.' });
    });
});

// Hesap Silme (Delete)
app.post('/hesap-sil', (req, res) => {
    if (!req.session.user) return res.redirect('/giris');
    const userId = req.session.user.id;

    db.run('DELETE FROM users WHERE id = ?', [userId], (err) => {
        if (err) {
            return res.render('profil', { user: req.session.user, error: 'Hesap silinirken bir hata oluştu.', success: null });
        }
        req.session.destroy();
        res.redirect('/');
    });
});

app.get('/cikis', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Server Başlatmak için
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sunucu http://0.0.0.0:${PORT} adresinde çalışıyor...`);
});
