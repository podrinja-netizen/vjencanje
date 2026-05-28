# Google Sheets RSVP — Korak po korak uputstvo

## 1. Napravite Google Sheet

1. Otvorite [Google Sheets](https://sheets.google.com)
2. Kliknite **+ Novo** (ili **Blank spreadsheet**)
3. Preimenujte Sheet u npr. "RSVP Amajla & Armin"
4. U prvom redu (zaglavlje) dodajte ove kolone:

| A | B | C | D |
|---|---|---|---|
| Vrijeme | Ime i prezime | Dolazi | Broj osoba |

---

## 2. Otvorite Apps Script

1. U Sheetuuu kliknite na meni: **Extensions → Apps Script**
2. Otvoriće se novi tab sa editorom koda
3. **Obrišite** sav defaultni kod (function myFunction(){})
4. Zalijepite sljedeći kod:

```javascript
function doPost(e) {
  try {
    // Parse JSON tijela zahtjeva
    var data = JSON.parse(e.postData.contents);
    
    // Otvori aktivni Sheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Formatiraj timestamp
    var timestamp = new Date(data.timestamp || new Date());
    var formatiranoVrijeme = Utilities.formatDate(
      timestamp,
      Session.getScriptTimeZone(),
      "dd.MM.yyyy HH:mm:ss"
    );
    
    // Dodaj novi red na kraj tabele
    sheet.appendRow([
      formatiranoVrijeme,           // Kolona A: Vrijeme
      data.ime || "",               // Kolona B: Ime i prezime
      data.dolazi ? "Da" : "Ne",    // Kolona C: Dolazi
      data.dolazi ? (data.brojOsoba || 1) : 0  // Kolona D: Broj osoba
    ]);
    
    // Vrati uspješan odgovor
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // U slučaju greške, vrati error
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test funkcija — možete je pokrenuti ručno za provjeru
function testDoPost() {
  var testData = {
    postData: {
      contents: JSON.stringify({
        ime: "Test Gost",
        dolazi: true,
        brojOsoba: 2,
        timestamp: new Date().toISOString()
      })
    }
  };
  var result = doPost(testData);
  Logger.log(result.getContent());
}
```

5. Kliknite **Ctrl+S** (ili floppy disk ikonu) da sačuvate

---

## 3. Deployajte kao Web App

1. Kliknite na dugme **Deploy** (plavo, gore desno)
2. Odaberite **New deployment**
3. Kliknite na ikonicu zupčanika ⚙️ pored "Select type" i odaberite **Web app**
4. Popunite polja:
   - **Description**: `RSVP Pozivnica v1`
   - **Execute as**: `Me` (vaš Google nalog)
   - **Who has access**: `Anyone` ← **VAŽNO! Mora biti "Anyone"**
5. Kliknite **Deploy**
6. Google će tražiti autorizaciju — kliknite **Authorize access**
7. Odaberite vaš Google nalog
8. Ako vidite "Google hasn't verified this app" — kliknite **Advanced → Go to (unsafe)**
9. Kliknite **Allow**
10. Kopirajte **Web app URL** — izgleda ovako:
    ```
    https://script.google.com/macros/s/AKfycbw.../exec
    ```

---

## 4. Postavite URL u projektu

Otvorite fajl `.env.local` i zalijepite URL:

```
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/VAŠA_SKRIPTA_ID/exec
```

**Restartujte dev server** (`Ctrl+C` pa `npm run dev`) da se učita nova env varijabla.

---

## 5. Testiranje

### Test A — Ručno u Apps Script editoru
1. Otvorite Apps Script editor
2. U dropdownu funkcija odaberite `testDoPost`
3. Kliknite **Run**
4. Provjerite Sheet — trebao bi se dodati novi red

### Test B — Iz aplikacije
1. Pokrenite aplikaciju: `npm run dev`
2. Otvorite `http://localhost:3000`
3. Popunite RSVP formu i pošaljite
4. Provjerite Google Sheet za novi red

### Test C — cURL (napredni test)
```bash
curl -X POST "VAŠ_SCRIPT_URL" \
  -H "Content-Type: application/json" \
  -d '{"ime":"Test Gost","dolazi":true,"brojOsoba":3,"timestamp":"2026-01-01T12:00:00Z"}'
```

---

## Napomene o CORS

Apps Script Web App automatski dodaje CORS headerse kad je deployovan sa "Anyone" pristupom.
Aplikacija koristi `mode: 'no-cors'` u fetch pozivu jer Apps Script ne podržava preflight OPTIONS zahtjeve standardno.
Ovo znači da aplikacija ne može provjeriti da li je zahtjev uspio na osnovu HTTP statusa, ali podaci **će biti upisani** u Sheet.
Ako trebate pouzdanu povratnu informaciju, možete napraviti Next.js API route (`app/api/rsvp/route.ts`) koji onda proksira zahtjev ka Apps Scriptu.

---

## Resetovanje RSVP podataka (pred dan vjenčanja)

Kad budete gotovi sa testiranjem i hoćete čiste podatke:
1. U Sheetu selektujte sve redove osim zaglavlja (red 1)
2. Desni klik → **Delete rows**
3. Zaglavlje ostaje, podaci su obrisani

---

## Zaštita Sheeta (opcionalno)

Da gosti ne mogu direktno editovati Sheet:
1. **Data → Protect sheets and ranges**
2. Dodajte zaštitu za cijeli Sheet
3. Izaberite "Only you" kao ko može editovati

Apps Script će i dalje moći upisivati podatke jer radi u vašem imenu.
