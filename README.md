# 🌸 Undangan Pernikahan — Rizky & Amara

## Struktur File
```
wedding-invitation/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── cover.jpg       ← Foto cover (blur background)
    ├── hero.jpg        ← Foto hero section background
    ├── groom.jpg       ← Foto mempelai pria (square/portrait)
    ├── bride.jpg       ← Foto mempelai wanita (square/portrait)
    ├── venue.jpg       ← Foto venue/gedung
    ├── gallery1.jpg    ← Foto galeri 1
    ├── gallery2.jpg    ← Foto galeri 2
    ├── gallery3.jpg    ← Foto galeri 3
    ├── gallery4.jpg    ← Foto galeri 4
    ├── gallery5.jpg    ← Foto galeri 5
    ├── closing.jpg     ← Foto closing section
    └── music.mp3       ← Musik latar (opsional)
```

## Cara Penggunaan

1. Letakkan foto-foto di folder `assets/`
2. Edit `index.html` — ganti nama, tanggal, tempat
3. Edit `script.js` line 8 — ubah `WEDDING_DATE`
4. Buka `index.html` di browser

## Kustomisasi Nama & Tanggal
- **index.html** → cari "Rizky" dan "Amara", ganti nama mempelai
- **script.js** → `const WEDDING_DATE = new Date('2025-06-14T08:00:00+07:00');`

## Tips Foto
- Gunakan foto landscape (16:9) untuk cover, hero, venue, closing
- Gunakan foto square (1:1) atau portrait untuk groom & bride
- Ukuran ideal: 1600×900px (landscape), 800×800px (square)

## Browser Support
Chrome, Firefox, Safari, Edge — modern browsers only.
