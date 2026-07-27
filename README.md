# 🎬 Full-Stack MovieApp

> Modern web teknolojileri kullanılarak geliştirilmiş, kullanıcıların film arayüzlerini yönetebildiği, favori listeleri oluşturabildiği ve sisteme yeni filmler ekleyebildiği kapsamlı bir Full-Stack Film Arşivi ve Takip Uygulaması.

---

## 🛠️ Kullanılan Teknolojiler ve Mimari

Bu projede modern web standartlarına uygun olarak katmanlı bir mimari tercih edilmiştir:

### Frontend (İstemci Tarafı)
* **React.js / Vite:** Bileşen tabanlı hızlı arayüz geliştirme.
* **Axios:** RESTful API servisleriyle haberleşme ve veri alışverişi.
* **CSS3 / Tailwind CSS:** Modern, şık ve mobil uyumlu (responsive) tasarım.

### Backend (Sunucu Tarafı)
* **Node.js & Express.js:** Güçlü ve ölçeklenebilir REST API altyapısı.
* **PostgreSQL:** İlişkisel veritabanı yönetimi (film verileri ve kullanıcı favorileri için).
* **pg (node-postgres):** PostgreSQL ve Node.js arasındaki veritabanı bağlantısı ve sorgu yönetimi.

---

## ✨ Temel Özellikler

* **🎥 Film Listeleme ve Detay:** Veritabanından çekilen filmlerin ana sayfada listelenmesi ve detay görüntüleme.
* **➕ Film Ekleme (Admin/Kullanıcı):** Backend API'ye bağlanarak sisteme yeni film (adı, türü, yılı, afişi vb.) ekleme özelliği.
* **⭐ Favorilere Ekleme/Çıkarma:** Kullanıcıların beğendikleri filmleri favori listelerine ekleyip tek bir yerden yönetebilmesi.
* **🔍 Arama ve Filtreleme:** Arşivdeki filmler arasında hızlıca arama yapabilme.
* **🔗 RESTful API Entegrasyonu:** Frontend ve Backend'in tamamen bağımsız çalışıp HTTP istekleriyle (GET, POST, DELETE) haberleşmesi.

---

## 📂 Proje Dosya Yapısı

```text
movieapp/
├── backend/          # Node.js & Express API
│   ├── db/           # PostgreSQL bağlantı ayarları
│   ├── routes/       # Film ve favori endpoint'leri
│   └── server.js     # Sunucu başlangıç dosyası
└── frontend/         # React & Vite Arayüzü
    ├── src/
    │   ├── components/ # Yeniden kullanılabilir bileşenler
    │   ├── pages/      # Ana sayfa, favoriler, film ekleme sayfaları
    │   └── App.jsx     # Ana yönlendirme ve state yönetimi
