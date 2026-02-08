# Objašnjenje Rada - Diona Web Sajt

## Šta je urađeno

Napravljen je kompletni poslovni sajt za **Diona** — servis za restauraciju farova i auto detailing iz Beograda. Sajt je dizajniran u tamno plavoj i tamno sivoj boji, sa modernim i premium izgledom. Sav tekst je na srpskom jeziku.

## Stranice

### Glavna stranica (/)
Glavna stranica se sastoji od sledećih delova, redom odozgo ka dole:

1. **Navigacija (Navbar)** — Fiksirana na vrhu stranice. Sadrži logo "DIONA", linkove ka sekcijama (Usluge, Galerija, O nama), ikonice za Instagram i TikTok (povezane sa pravim profilima), i dugme "Kontakt" koje vodi do kontakt forme.

2. **Hero sekcija** — Veliki baner sa glavnim naslovom i pozivom na akciju. Prva stvar koju posetilac vidi.

3. **Usluge i Cene** — Četiri kartice sa uslugama:
   - Klima Uređaji (punjenje 5k, dezinfekcija 3k, combo 6.5k)
   - Softverske Greške (DPF, EGR, AdBlue rešenja)
   - Restauracija Farova (5k sa polimerizacijom)
   - Chip Tuning Stage 1 (150-300€)
   - Svaka kartica je klikabilna i otvara popup prozor sa detaljnim cenama, opisom i garancijom.

4. **O nama** — Sekcija o brendu Diona sa slikom i ključnim prednostima (profesionalna oprema, iskusni tehničari, garancija, mobilna usluga).

5. **Pre / Posle galerija** — Prikaz 3 fotografije "Pre" tretmana i 3 fotografije "Posle" tretmana. Dugme "Pogledajte Sve Radove" vodi na posebnu stranicu galerije.

6. **Kontakt forma** — Forma za slanje upita (ime, email, poruka). Podaci se čuvaju u bazi podataka.

7. **Footer** — Logo, copyright tekst, i linkovi ka društvenim mrežama.

### Galerija stranica (/galerija)
Posebna stranica sa kompletnom kolekcijom fotografija i video snimaka. Ima filtriranje — može se prikazati sve, samo fotografije ili samo video. Klikom na fotografiju otvara se uvećani prikaz (lightbox) sa navigacijom levo/desno.

### Admin panel (/admin)
Zaštićena stranica za vlasnika servisa. Pristup je sa lozinkom (podešena u okruženju kao ADMIN_PASSWORD). Ovde se vide svi upiti iz kontakt forme — ime, email, poruka, datum. Moguće je označiti upit kao pročitan/nepročitan, odgovoriti na email, ili obrisati upit. Sesija ostaje aktivna 24 sata.

## Društvene mreže
- Instagram: https://www.instagram.com/dionaservisbg/
- TikTok: https://www.tiktok.com/@dionaservisbg

## Medijski fajlovi
Slike i video snimci se nalaze u folderu `client/public/media/`. Tu je 6 fotografija (.jpg) i 6 video snimaka (.mp4).

## Tehnički detalji
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion (animacije)
- **Backend**: Express.js server
- **Baza podataka**: PostgreSQL (čuva upite iz kontakt forme)
- **Fontovi**: Outfit (naslovi), Inter (tekst)
- **Boje**: Tamno plava (primary) + tamno siva (background)

## Korisničke Preference
- Jezik: Srpski
- Stil: Čist, moderan, premium auto estetika
- Navigacija: Usluge, Galerija (posebna stranica), O nama, Kontakt (dugme)