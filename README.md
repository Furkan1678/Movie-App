# 🎬 Movie App | Film Arama ve Değerlendirme Uygulaması

Bu proje, sinema tutkunları için geliştirilmiş modern ve kullanıcı dostu bir **film arama ve değerlendirme uygulaması**dır. Kullanıcılar, **The Movie Database (TMDb)** API’sini kullanarak filmleri arayabilir, detaylarını görüntüleyebilir, kişisel izleme listelerine ekleyebilir ve filmlere yıldız bazlı puanlar verebilir. **React** ile inşa edilen bu uygulama, şık bir arayüz ve akıcı bir kullanıcı deneyimi sunar. Film keşfini keyifli ve pratik hale getiren bu uygulama, yerel depolama ile listelerinizi kalıcı olarak saklar ve responsive tasarımıyla her cihazda harika görünür!

### 🎯 Özellikler
- **Film Arama ve Filtreleme**: Anahtar kelimelerle filmleri arayın ve sayfalama ile sonuçları kolayca gezin.
- **Detaylı Film Bilgileri**: Seçilen filmin özeti, çıkış tarihi, türü, puanı ve posterini görüntüleyin.
- **Kişisel İzleme Listesi**: Beğendiğiniz filmleri listenize ekleyin, silin ve ortalama puan, süre gibi özet istatistiklerini görün.
- **Yıldız Puanlama Sistemi**: Filmlere 1-5 yıldız arasında puan verin; puanlar yerel depolamada saklanır.
- **Sayfalama Desteği**: Arama sonuçlarını ileri/geri butonlarıyla rahatça yönetin.
- **Hata ve Yüklenme Yönetimi**: API hataları veya yüklenme durumları, kullanıcıya şık ve anlaşılır şekilde bildirilir.
- **Yerel Depolama**: Seçtiğiniz filmler tarayıcıda kalıcı olarak saklanır, böylece sayfa yenilendiğinde listeniz kaybolmaz.

### 🛠️ Kullanılan Teknolojiler ve Araçlar
- **React**: Dinamik ve interaktif kullanıcı arayüzü için ana JavaScript kütüphanesi.
- **React Hooks**: `useState` ve `useEffect` ile durum yönetimi ve yan etkiler.
- **Özel Hook’lar**:
  - `useMovies`: Film arama ve sayfalama için TMDb API çağrıları.
  - `useMovieDetails`: Seçilen filmin detaylarını çekmek için.
  - `useLocalStorage`: Kullanıcı listesini tarayıcıda saklamak için.
- **The Movie Database (TMDb) API**: Gerçek zamanlı film verileri için harici servis (API anahtarı: `3f26d7692fa625aff275348ce4f9dd10`).
- **Bootstrap**: Responsive tasarım ve şık UI için CSS framework’ü.
- **Bootstrap Icons**: Arayüzde kullanılan modern ikon seti.
- **PropTypes**: Bileşen prop’larının tip kontrolü için.
- **Fetch API**: TMDb API ile HTTP istekleri için.
- **CSS & JSX**: Özel stiller ve React bileşen yapıları.
- **Yardımcı Fonksiyonlar**: Ortalama hesaplama (`getAverage`) ve API çağrı iptali için `AbortController`.

### 📂 Proje Yapısı
```
movie-app/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Nav.js         # Navigasyon çubuğu
│   │   │   ├── Logo.js        # Uygulama logosu
│   │   │   ├── Search.js      # Arama input alanı
│   │   │   ├── NavSearchResult.js  # Arama sonuç sayısı
│   │   ├── SelectedMovies/
│   │   │   ├── Main.js        # Ana içerik kapsayıcısı
│   │   │   ├── ListContainer.js  # Liste kapsayıcı bileşeni
│   │   │   ├── Pagination.js  # Sayfalama bileşeni
│   │   │   ├── ErrorMessage.js  # Hata mesajları
│   │   │   ├── Loading.js     # Yüklenme spinner’ı
│   │   │   ├── MyListSummary.js  # Kullanıcı listesi özeti
│   │   │   ├── MyMovieList.js  # Kullanıcı film listesi
│   │   │   ├── MyListMovie.js  # Tekil film bileşeni
│   │   ├── Movies/
│   │   │   ├── MovieList.js   # Film listesi
│   │   │   ├── Movie.js       # Tekil film bileşeni
│   │   │   ├── MovieDetails.js  # Film detayları
│   ├── hooks/
│   │   ├── useMovies.js       # Film arama ve sayfalama hook’u
│   │   ├── useMovieDetails.js  # Film detayları hook’u
│   │   ├── useLocalStorage.js  # Yerel depolama hook’u
│   ├── helpers/
│   │   ├── index.js           # Yardımcı fonksiyonlar (örn. getAverage)
│   ├── App.js                 # Ana uygulama bileşeni
│   ├── App.css                # Özel stiller
├── public/
├── README.md                  # Bu dosya
├── package.json               # Bağımlılıklar ve betikler
```

### 📥 Kurulum ve Çalıştırma
1. **Depoyu Klonlayın**:
   ```bash
   git clone https://github.com/Furkan1678/Movie-App.git
   ```
2. **Proje Dizinine Gidin**:
   ```bash
   cd movie-app
   ```
3. **Bağımlılıkları Yükleyin**:
   ```bash
   npm install
   ```
4. **Geliştirme Sunucusunu Başlatın**:
   ```bash
   npm start
   ```
5. Tarayıcınızda `http://localhost:3000` adresine gidin.

**Not**: TMDb API anahtarını `.env` dosyasına ekleyin (`REACT_APP_TMDB_API_KEY=3f26d7692fa625aff275348ce4f9dd10`) veya kodda doğrudan kullanın. Ücretsiz bir TMDb hesabı ile kendi anahtarınızı alabilirsiniz.

### 🚀 Kullanım Senaryoları
1. **Film Arama**:
   - Arama çubuğuna bir film adı yazın (en az 4 karakter).
   - Sonuçlar otomatik olarak listelenir.
2. **Film Detaylarını Görüntüleme**:
   - Bir filme tıklayarak özet, tür, puan gibi detayları görün.
3. **Listeye Ekleme**:
   - Film detay ekranında yıldızla puan verin ve “Listeye Ekle” butonuna tıklayın.
4. **Listeden Silme**:
   - Kendi listenizdeki filmlerin yanındaki “Sil” butonuna tıklayın.
5. **Özet Görüntüleme**:
   - Listenizin toplam film sayısı, ortalama puan ve süre bilgilerini görün.
6. **Sayfalama**:
   - Arama sonuçlarında “İleri” ve “Geri” butonlarıyla gezinin.

### 🎨 Stil
- **Bootstrap**: Responsive grid sistemi ve modern UI bileşenleri.
- **Özel CSS**: Film kartları, yıldız puanlama sistemi ve yüklenme animasyonları için.
- **Bootstrap Icons**: Arama, yıldız, saat gibi ikonlar için.
- **Minimalist Tasarım**: Kullanıcı dostu, sade ve şık bir arayüz.

### 🤝 Katkıda Bulunma
- Hataları bildirmek veya yeni özellikler önermek için **Issues** açabilirsiniz.
- Yeni özellikler veya düzeltmeler için **Pull Request** gönderin.
- Geri bildirimlerinizle projeyi daha iyi hale getirelim! 🚀

### 📝 Notlar
- Proje, öğrenme ve geliştirme amaçlı oluşturulmuştur.
- TMDb API’sinin kullanım sınırlarına dikkat edin (ücretsiz planda sınırlı istek hakkı).
- Daha fazla özellik (ör. kategori filtreleme, sıralama) eklenebilir!

---


## Screenshots | Ekran Görüntüleri



![Movie App Screenshot](/img/Screenshot_1.jpg)

![Movie App Screenshot](/img/Screenshot_2.jpg)

![Movie App Screenshot](/img/Screenshot_3.jpg)

![Movie App Screenshot](/img/Screenshot_4.jpg)

![Movie App Screenshot](/img/Screenshot_5.jpg)



## EN

This project is a modern, user-friendly **movie search and rating application** designed for movie enthusiasts. Using **The Movie Database (TMDb)** API, users can search for movies, view detailed information, add them to personal watchlists, and rate them with a star-based system. Built with **React**, this app offers a sleek interface and seamless user experience. It makes movie discovery fun and practical, with local storage to keep your lists persistent and a responsive design that looks great on any device!

### 🎯 Features
- **Movie Search and Filtering**: Search movies by keywords and navigate results with pagination.
- **Detailed Movie Information**: View a movie’s summary, release date, genres, rating, and poster.
- **Personal Watchlist**: Add, remove, and view summary statistics (average rating, duration, etc.) of your favorite movies.
- **Star Rating System**: Rate movies from 1 to 5 stars; ratings are saved in local storage.
- **Pagination Support**: Easily manage search results with next/previous buttons.
- **Error and Loading Management**: API errors or loading states are displayed clearly and elegantly.
- **Local Storage**: Selected movies are stored persistently in the browser, ensuring your list survives page refreshes.

### 🛠️ Technologies and Tools Used
- **React**: Core JavaScript library for dynamic, interactive user interfaces.
- **React Hooks**: `useState` and `useEffect` for state management and side effects.
- **Custom Hooks**:
  - `useMovies`: Handles movie search and pagination API calls.
  - `useMovieDetails`: Fetches details for the selected movie.
  - `useLocalStorage`: Manages user lists in browser storage.
- **The Movie Database (TMDb) API**: External service for real-time movie data (API key: `3f26d7692fa625aff275348ce4f9dd10`).
- **Bootstrap**: CSS framework for responsive design and polished UI components.
- **Bootstrap Icons**: Modern icon set for search, stars, and more.
- **PropTypes**: Type-checking for component props.
- **Fetch API**: For HTTP requests to the TMDb API.
- **CSS & JSX**: Custom styles and React component structures.
- **Helpers**: Average calculation (`getAverage`) and `AbortController` for canceling API requests.

### 📂 Project Structure
```
movie-app/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Nav.js         # Navigation bar
│   │   │   ├── Logo.js        # Application logo
│   │   │   ├── Search.js      # Search input field
│   │   │   ├── NavSearchResult.js  # Search result count
│   │   ├── SelectedMovies/
│   │   │   ├── Main.js        # Main content container
│   │   │   ├── ListContainer.js  # List container component
│   │   │   ├── Pagination.js  # Pagination component
│   │   │   ├── ErrorMessage.js  # Error messages
│   │   │   ├── Loading.js     # Loading spinner
│   │   │   ├── MyListSummary.js  # User list summary
│   │   │   ├── MyMovieList.js  # User movie list
│   │   │   ├── MyListMovie.js  # Single movie component
│   │   ├── Movies/
│   │   │   ├── MovieList.js   # Movie list
│   │   │   ├── Movie.js       # Single movie component
│   │   │   ├── MovieDetails.js  # Movie details
│   ├── hooks/
│   │   ├── useMovies.js       # Movie search and pagination hook
│   │   ├── useMovieDetails.js  # Movie details hook
│   │   ├── useLocalStorage.js  # Local storage hook
│   ├── helpers/
│   │   ├── index.js           # Utility functions (e.g., getAverage)
│   ├── App.js                 # Main application component
│   ├── App.css                # Custom styles
├── public/
├── README.md                  # This file
├── package.json               # Dependencies and scripts
```

### 📥 Installation and Running
1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Furkan1678/Movie-App.git
   ```
2. **Navigate to the Project Directory**:
   ```bash
   cd movie-app
   ```
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Start the Development Server**:
   ```bash
   npm start
   ```
5. Open your browser and go to `http://localhost:3000`.

**Note**: Add the TMDb API key to a `.env` file (`REACT_APP_TMDB_API_KEY=3f26d7692fa625aff275348ce4f9dd10`) or use it directly in the code. You can get your own free key from TMDb.

### 🚀 Usage Scenarios
1. **Search for Movies**:
   - Enter a movie title in the search bar (minimum 4 characters).
   - Results are displayed automatically.
2. **View Movie Details**:
   - Click a movie to see its summary, genres, rating, and more.
3. **Add to Watchlist**:
   - In the movie details screen, rate the movie with stars and click “Add to List.”
4. **Remove from Watchlist**:
   - Click the “Delete” button next to a movie in your list.
5. **View Summary**:
   - See the total number of movies, average rating, and duration in your list.
6. **Pagination**:
   - Navigate search results using “Next” and “Previous” buttons.

### 🎨 Styling
- **Bootstrap**: Responsive grid system and modern UI components.
- **Custom CSS**: For movie cards, star rating system, and loading animations.
- **Bootstrap Icons**: For search, star, and clock icons.
- **Minimalist Design**: Clean, user-friendly, and visually appealing interface.

### 🤝 Contributing
- Open **Issues** to report bugs or suggest new features.
- Submit **Pull Requests** for fixes or enhancements.
- Let’s make this project better together! 🚀

### 📝 Notes
- This project is built for learning and development purposes.
- Be mindful of TMDb API rate limits (free plan has request limits).
- Future enhancements could include category filtering or sorting options!