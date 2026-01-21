const sqlite3 = require('sqlite3').verbose();

// Veritabanına bağlan
const db = new sqlite3.Database('./aysmed.db', (err) => {
    if (err) {
        console.error('Hata:', err.message);
    } else {
        console.log('--- AYSMED Veritabanı Kontrol Paneli ---');

        // Kullanıcıları listele
        db.all('SELECT id, username, email, password, created_at FROM users', [], (err, rows) => {
            if (err) {
                console.error('Veri çekme hatası:', err.message);
            } else {
                console.log('\nKayıtlı Kullanıcı Listesi:');
                console.log('--------------------------------------------------');
                rows.forEach((user) => {
                    console.log(`ID: ${user.id} | İsim: ${user.username} | Email: ${user.email} | Şifre: ${user.password}`);
                });
                console.log('--------------------------------------------------');
                console.log(`Toplam Kayıt Sayısı: ${rows.length}`);
            }
            db.close();
        });
    }
});
