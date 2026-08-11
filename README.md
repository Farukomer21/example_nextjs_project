# 🎬 Movie Watchlist Backend API

Kullanıcıların film listeleri oluşturmasını, izleme durumlarını yönetmesini (İzlenecek, İzleniyor, Tamamlandı, Bırakıldı) ve puanlama yapabilmesini sağlayan modern **RESTful Backend API** projesi.

Proje, güncel backend standartlarına uygun olarak **Express.js**, **Prisma ORM**, **PostgreSQL** ve **Zod** veri doğrulama kütüphaneleri kullanılarak katmanlı mimari (Clean Architecture) ilkesiyle geliştirilmiştir.

---

## 🛠 Kullanılan Teknolojiler

- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js 5.x
- **Veritabanı & ORM:** PostgreSQL & Prisma ORM (`@prisma/adapter-pg`)
- **Kimlik Doğrulama:** JWT (JSON Web Tokens) & `bcrypt`
- **Veri Doğrulama (Validation):** Zod
- **Çevre Değişkenleri:** dotenv
- **Geliştirme Araçları:** Nodemon, Prisma CLI

---

## 📁 Proje Klasör Yapısı

```text
├── prisma/
│   ├── migrations/      # Veritabanı migrasyon geçmişi
│   ├── schema.prisma    # Veritabanı şema ve model tanımları
│   └── seed.js          # Örnek film verisi seed betiği
├── src/
│   ├── config/          # Veritabanı ve çevre bağlantı yapılandırmaları
│   ├── controller/      # HTTP isteklerini işleyen denetleyiciler
│   ├── middleware/      # Auth ve Validation ara yazılımları
│   ├── routes/          # API Route tanımları
│   ├── utils/           # Yardımcı fonksiyonlar (JWT, Hash vb.)
│   ├── validators/      # Zod doğrulama şemaları
│   └── server.js        # Uygulama başlangıç noktası
├── .env.example         # Örnek çevre değişkenleri şablonu
├── package.json
└── README.md
```

---

## 🚀 Kurulum ve Çalıştırma

### 1. Depoyu Klonlayın
```bash
git clone https://github.com/KULLANICI_ADI/movie-watchlist-backend.git
cd movie-watchlist-backend
```

### 2. Bağımlılıkları Yükleyin
```bash
npm install
```

### 3. Çevre Değişkenlerini Ayarlayın
`.env.example` dosyasının bir kopyasını oluşturup `.env` adıyla kaydedin ve PostgreSQL bağlantı bilgilerinizi girin:

```bash
cp .env.example .env
```

`.env` içeriği:
```env
PORT=5001
NODE_ENV=development
DATABASE_URL="postgresql://postgres:password@localhost:5432/movie_db?schema=public"
JWT_SECRET="super_secret_jwt_key"
```

### 4. Veritabanı Migrasyonlarını Çalıştırın
Prisma migrasyonlarını veritabanına uygulayın:
```bash
npx prisma migrate dev
```

*(Opsiyonel)* Örnek verileri veritabanına yüklemek için:
```bash
npm run seed:movie
```

### 5. Sunucuyu Başlatın
Geliştirme modunda çalıştırmak için:
```bash
npm run dev
```

Sunucu varsayılan olarak `http://localhost:5001` adresinde çalışacaktır.

---

## 📡 API Endpoint'leri

### 🔐 Kimlik Doğrulama (`/auth`)
| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `POST` | `/auth/register` | Yeni kullanıcı kaydı |
| `POST` | `/auth/login` | Kullanıcı girişi ve JWT token alma |
| `GET` | `/auth/logout` | Oturum kapatma |

### 🎬 Filmler (`/movie`)
| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/movie` | Film listesini getirir |

### 📌 İzleme Listesi (`/watchlist` - Authorization Header Gerektirir)
| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `POST` | `/watchlist` | İzleme listesine yeni film ekler |
| `DELETE` | `/watchlist/:id` | İzleme listesinden öge siler |

### 🩺 Sistem Durumu
| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/health` | API sağlık durumunu döner |

---

## 🗄️ Veritabanı Modelleri

- **User:** Kullanıcı bilgileri (UUID, Name, Email, Hashed Password).
- **Movie:** Film bilgileri (Title, Overview, ReleaseYear, Genres, Runtime, PosterUrl).
- **WatchListItem:** Kullanıcı ve Film arasındaki ilişki tablosu. İzleme durumu (`PLANNED`, `WATCHING`, `COMPLETED`, `DROPPED`), puanlama ve kişisel notlar içerir.

---

## 📄 Lisans
Bu proje [ISC](LICENSE) lisansı ile lisanslanmıştır.
