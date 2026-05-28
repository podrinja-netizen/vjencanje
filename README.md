# Amajla & Armin — Digitalna Vjenčana Pozivnica

Premium digitalna pozivnica sa glassmorphism dizajnom, video pozadinom i RSVP formom.

---

## Pokretanje lokalno

```bash
# 1. Instalirajte dependencije
npm install

# 2. Kopirajte env fajl
cp .env.example .env.local
# Zatim uredite .env.local i ubacite vaš Google Script URL (vidi GOOGLE_SHEETS_SETUP.md)

# 3. Pokrenite dev server
npm run dev
```

Otvorite `http://localhost:3000` u browseru.

---

## Gdje ubaciti video

**Fajl:** `public/video/background.mp4`

Aplikacija automatski pokušava učitati ovaj video. Ako ga nema ili se ne učita, prikazuje se animated gradient pozadina (plavičasta).

### Preporučeni besplatni izvori svadbenih videa:

| Site | Pretraga | Link |
|------|----------|------|
| **Pexels** | "white flowers", "falling petals", "wedding floral", "rose petals" | pexels.com/videos |
| **Coverr** | "wedding", "flowers", "petals" | coverr.co |
| **Mixkit** | sekcija "Wedding" | mixkit.co/free-stock-video |

### Preporučen format za web:
- **Format:** MP4, H.264 codec
- **Rezolucija:** 1920x1080 (Full HD)
- **Trajanje:** 10-30 sekundi (loop)
- **Veličina:** do 15-20MB (za mobilne mreže)

### Kompresija videa (besplatno):
Koristite **HandBrake** (handbrake.fr):
1. Otvorite video u HandBrake
2. Preset: Web > Gmail Large 3 Minutes 720p30
3. Quality: RF 28-30
4. Izlazni format: MP4

Mozete dodati i WebM verziju kao `public/video/background.webm` za bolje performanse.

---

## Gdje ubaciti muziku

**Fajl:** `public/audio/song.mp3`

Muzika je defaultno iskljucena (browser autoplay pravila). Gosti mogu sami ukljuciti klikom na ikonu zvucnika (gore desno).

### Besplatna muzika bez autorskih prava:
- **Pixabay Music:** pixabay.com/music - pretraga "wedding", "romantic piano", "instrumental"
- **Free Music Archive:** freemusicarchive.org
- **ccMixter:** ccmixter.org

---

## Personalizacija

Svi podaci o vjencanju su u jednom fajlu:

```
config/invitation.ts
```

Promijenite tamo: imena, datum, raspored, adresu, Google Maps link, RSVP rok.

---

## Open Graph slika (WhatsApp/Instagram preview)

Dodajte fajl `public/og-image.jpg` (1200x630px) za lijepi preview kad se link salje.

---

## Deploy na Vercel

```bash
# Opcija 1: Vercel CLI
npm i -g vercel
vercel

# Opcija 2: GitHub + Vercel Dashboard
# 1. Push kod na GitHub repozitorij
# 2. Otvorite vercel.com > New Project
# 3. Importujte GitHub repo
# 4. Dodajte Environment Variable:
#    NEXT_PUBLIC_GOOGLE_SCRIPT_URL = vas Apps Script URL
# 5. Deploy!
```

---

## Struktura projekta

```
wedding-invite/
├── app/
│   ├── layout.tsx          # Meta tagovi, fontovi, OG tagovi
│   ├── page.tsx            # Glavna stranica
│   └── globals.css         # Tailwind + custom CSS
├── components/
│   ├── BackgroundVideo.tsx # Video pozadina + CSS gradient fallback
│   ├── Details.tsx         # Sekcija sa rasporedima i lokacijom
│   ├── FloralOrnament.tsx  # SVG ornamenti
│   ├── GlassCard.tsx       # Glassmorphism kartica
│   ├── Hero.tsx            # Hero sa imenima i datumom
│   ├── Loader.tsx          # Intro loader animacija
│   ├── MusicToggle.tsx     # Dugme za muziku
│   └── RsvpForm.tsx        # RSVP forma + Google Sheets
├── config/
│   └── invitation.ts       # SVE MIJENJATE OVDJE
├── public/
│   ├── video/background.mp4  # Ubacite vas video
│   ├── audio/song.mp3        # Ubacite vasu muziku
│   └── og-image.jpg          # Slika za WhatsApp preview
├── .env.local              # Google Script URL
├── .env.example
├── GOOGLE_SHEETS_SETUP.md  # Uputstvo za Google Sheets
└── README.md
```

---

## Checklist prije slanja gostima

- [ ] Ubacen video (public/video/background.mp4)
- [ ] Ubacena muzika (public/audio/song.mp3) - opcionalno
- [ ] Ubacena OG slika (public/og-image.jpg)
- [ ] Provjeren config/invitation.ts - tacni podaci
- [ ] Google Sheets podesen i URL u .env.local
- [ ] Testirano RSVP slanje - podaci stigli u Sheet
- [ ] Deployano na Vercel
- [ ] Testirano na iPhoneu i Android telefonu
- [ ] Link lijepo izgleda kad se salje na WhatsApp
