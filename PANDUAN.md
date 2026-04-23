# Panduan Undangan Pernikahan Digital - Rizky & Amara

## 📋 Deskripsi Proyek

Undangan pernikahan digital premium yang dirancang dengan responsif untuk semua perangkat (smartphone, tablet, desktop). Fitur modern dengan navigasi bottom tab seperti aplikasi mobile native.

---

## ✨ Fitur Utama

### 1. **Halaman Pembuka (Cover)**
- Cover screen elegan dengan tombol "Buka Undangan"
- Animasi fade-in yang smooth
- Responsif di semua ukuran layar

### 2. **Navigasi Bottom Tab Bar**
- 5 tab navigasi: Cover, Couple, Event, Gallery, Wish
- Indikator active state dengan highlight gold
- Ikon yang intuitif untuk setiap section
- Fixed di bagian bawah dengan blur effect backdrop

### 3. **Konten Utama (6 Sections)**

#### Hero Section
- Informasi pernikahan dengan background image
- Animasi scroll hint
- Corner frames dekoratif

#### Hitung Mundur
- Countdown timer real-time ke hari pernikahan
- Update otomatis setiap detik
- Format Hari : Jam : Menit : Detik

#### Mempelai (Couple)
- Tampilan foto pasangan dengan frame circular
- Informasi orang tua
- Layout responsif (side-by-side di desktop, stacked di mobile)

#### Waktu & Tempat (Event)
- 2 event cards: Akad Nikah & Resepsi
- Informasi lengkap dengan alamat
- Background image dengan overlay

#### Galeri Foto
- Carousel gallery menggunakan Swiper.js
- Auto-play dengan pause on hover
- Navigation buttons & pagination dots
- Responsive grid

#### Penutup (Closing)
- Quote Qur'an dengan transliterasi
- Pesan penutup yang elegan
- Hashtag pernikahan

#### Wish & RSVP (Baru!)
- Form untuk menerima ucapan & doa
- Input untuk nama, pesan, dan konfirmasi kehadiran
- Tombol submit dengan validasi
- Success message setelah submit

### 4. **Musik Latar**
- Toggle button musik di top-right
- Volume fade-in otomatis saat cover dibuka
- Control play/pause dengan visual indicator

### 5. **Responsivitas Penuh**
- Mobile-first design approach
- Breakpoints:
  - **Mobile**: < 480px (font scaling, touch-friendly)
  - **Tablet**: 480px - 768px
  - **Desktop**: 768px+
- Viewport meta tags untuk optimal mobile view
- Touch-friendly button sizes (min 44px)

---

## 🎨 Tema & Warna

**Color Palette:**
- **Cream**: `#faf7f2` - Background utama
- **Gold**: `#c9a96e` - Accent & highlights
- **Charcoal**: `#2c2c2c` - Text
- **Dark BG**: `#1a1510` - Untuk sections gelap

**Typography:**
- **Serif**: Playfair Display (headings)
- **Script**: Cormorant Garamond (decorative)
- **Sans**: Poppins (body text)

---

## 📱 Responsivitas & Breakpoints

### Desktop (> 768px)
- Layout full width
- Gap yang lebih luas
- Bottom nav height: 70px

### Tablet (600px - 768px)
- Optimasi padding & margin
- Font scaling: 15px
- Grid adjustments

### Mobile (480px - 600px)
- Font scaling: 13px
- Touch-friendly spacing
- Optimized form inputs (font-size 16px untuk prevent zoom)

### Small Phone (< 360px)
- Font scaling: 12px
- Tab labels hidden (icons only)
- Minimal padding

---

## 🔧 Teknologi yang Digunakan

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Advanced layouts, animations, gradients
- **JavaScript (ES6+)** - DOM manipulation, event handling
- **Swiper.js** - Gallery carousel
- **Google Fonts** - Typography

### Fitur JavaScript
- Intersection Observer - Lazy animations
- Event listeners - Scroll & keyboard navigation
- Touch events - Mobile swipe support
- Form validation - Wish form submission

---

## 📂 Struktur File

```
undangan/
├── index.html          # Main HTML file
├── style.css           # Stylesheet
├── script.js           # JavaScript logic
├── assets/             # Media folder
│   ├── cover.jpg
│   ├── hero.jpg
│   ├── groom.jpg
│   ├── bride.jpg
│   ├── venue.jpg
│   ├── closing.jpg
│   ├── gallery1-5.jpg
│   └── music.mp3
└── README.md
```

---

## 🚀 Cara Menggunakan

### 1. **Setup Local**
```bash
# Copy folder ke htdocs
cp -r undangan c:/xampp/htdocs/

# Akses via browser
http://localhost/undangan/
```

### 2. **Membuka Undangan**
- Klik tombol "Buka Undangan" di cover
- Musik akan mulai diputar
- Scroll atau gunakan tab navigasi untuk navigasi

### 3. **Navigasi**
- **Tab di bawah**: Klik untuk langsung ke section
- **Keyboard**: ArrowUp/ArrowDown untuk navigasi
- **Touch**: Swipe up/down di mobile
- **Mouse**: Scroll normal juga support

### 4. **Fitur Musik**
- Klik icon musik di top-right untuk toggle
- Volume otomatis fade-in saat dibuka

### 5. **Submit Wish**
- Isi form di section Wish & RSVP
- Nama, Pesan, dan Konfirmasi Kehadiran
- Klik "Kirim Ucapan"
- Data disimpan (bisa dintegrasikan dengan backend)

---

## ⚙️ Customization

### Mengubah Informasi
Edit di `index.html`:
```html
<!-- Tanggal -->
<p class="cover__date">Sabtu, 14 Juni 2025</p>

<!-- Nama -->
<h1 class="cover__names">
  <span>Rizky</span>
  <span>&amp;</span>
  <span>Amara</span>
</h1>

<!-- Event Details -->
<p class="event__day">Sabtu, 14 Juni 2025</p>
<p class="event__time">08.00 – 10.00 WIB</p>
```

### Mengubah Warna
Edit CSS variables di `style.css`:
```css
:root {
  --gold: #c9a96e;        /* Ubah warna accent */
  --cream: #faf7f2;       /* Ubah background */
  --text: #4a4035;        /* Ubah text color */
}
```

### Menambah/Mengubah Gambar
1. Upload gambar ke folder `assets/`
2. Update src di HTML:
```html
<img src="assets/custom-image.jpg" alt="Description">
```

### Mengubah Musik
1. Replace `assets/music.mp3` dengan file musik baru
2. Audio akan otomatis diputar saat cover dibuka

---

## 📊 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Full |
| Firefox | ✅ Full |
| Safari  | ✅ Full |
| Edge    | ✅ Full |
| IE 11   | ❌ No   |

---

## 📸 Screenshots

### Mobile (375px)
- Bottom nav dengan 5 tabs
- Responsive layout
- Touch-friendly

### Tablet (768px)
- Wider layout
- Better spacing
- Full navigation visible

### Desktop (1024px+)
- Full-screen experience
- Optimal readability
- All features enhanced

---

## 🔐 Data Privacy

Form submission saat ini:
- Data disimpan di console.log
- Bisa dintegrasikan dengan backend API
- Untuk production, setup endpoint di JavaScript:

```javascript
// Edit di script.js - function submitWish()
const response = await fetch('/api/wishes', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(wishData)
});
```

---

## 🐛 Troubleshooting

### Musik tidak diputar
- Check browser audio settings
- Pastikan volume tidak di-mute
- Refresh page dan coba lagi

### Gambar tidak muncul
- Verify path di src attribute
- Check file extension (jpg/png)
- Pastikan file ada di assets folder

### Bottom nav tidak responsive
- Clear browser cache (Ctrl+Shift+Del)
- Check viewport meta tag di HTML
- Verify CSS media queries

---

## 📞 Support & Maintenance

Untuk questions atau issues:
1. Cek struktur HTML / CSS / JS
2. Verify asset files exist
3. Check browser console untuk errors
4. Test di berbagai browser

---

## 📝 Versi & Updates

**v1.0** (Current)
- ✅ Navigasi bottom tab bar
- ✅ Responsive design (320px - 1920px)
- ✅ Wish & RSVP form
- ✅ Smooth animations
- ✅ Mobile optimization

**Planned Features**
- 🔄 Backend integration
- 🔄 Guest list management
- 🔄 Admin dashboard
- 🔄 Share to social media

---

## 📄 Lisensi

Undangan Digital - Private Use
All rights reserved to Rizky & Amara 💍

---

**Created with ❤️ for Rizky & Amara Wedding**
**Responsive Design for All Devices**
