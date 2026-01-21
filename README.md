# AYSMED MEDİCAL CENTER - Web Projesi

Bu proje, Hastane Yönetim Sistemi için geliştirilmiş bir web uygulamasıdır. Ödev kriterlerine uygun olarak Node.js, Express ve SQLite teknolojileri kullanılmıştır.

## Proje Özellikleri 
1. **Sayfa Sayısı:** 8+ dinamik sayfa.
2. **Teknolojiler:** Node.js, Express, EJS, SQLite3.
3. **Component Yapısı:** Header ve Footer bölümleri olarak ayrılmış ve tüm sayfalarda ortak kullanılmıştır.
4. **CRUD İşlemleri:**
   - **Create:** Kayıt Ol sayfası ile yeni kullanıcı ekleme.
   - **Read:** Giriş Yapma ve Profil bilgilerini görüntüleme.
   - **Update:** Profil sayfasından isim ve şifre güncelleme.
   - **Delete:** Profil sayfasından hesabı tamamen silme.

## Kurulum ve Çalıştırma
Sistemi çalıştırmak için aşağıdaki komutları kullanabilirsiniz:

```bash
# Bağımlılıkları kur
npm install

# Sunucuyu başlat
node server.js
```

Sunucu başladıktan sonra tarayıcıdan `http://localhost:3000` adresine giderek sistemi görebilirsiniz.

## Veritabanı Kontrolü
Veritabanındaki kayıtları terminal üzerinden görmek için:
```bash
node view-db.js
```

Ayrıca `aysmed.db` dosyası **DB Browser for SQLite** programı ile de açılabilir.
