# HONTISLINK

Fruitautomaat met uitschuivende rollen en Golden Spins, gespeeld met speelgeld.
Dit is een statische website: geen server, geen database, geen build-stap.

## Op Vercel zetten

**Via GitHub (geen installatie nodig)**
1. Maak op github.com een nieuwe repository, bijvoorbeeld `hontislink`.
2. Kies "uploading an existing file" en sleep de inhoud van deze map erin
   (index.html, manifest.webmanifest, sw.js, vercel.json en de map icons). Klik op Commit.
3. Ga naar vercel.com, log in met GitHub en kies Add New → Project.
4. Kies de repository `hontislink` en klik op Deploy. Je hoeft niets in te stellen.
5. Na een halve minuut krijg je een adres zoals `hontislink.vercel.app`.

**Via de opdrachtregel**
```
cd hontislink
npx vercel --prod
```

## Op de telefoon zetten
- iPhone/iPad: open het adres in Safari → Deel-knop → "Zet op beginscherm".
- Android: open het adres in Chrome → menu (⋮) → "App installeren" of "Toevoegen aan startscherm".

De app opent dan schermvullend met een eigen icoon, en werkt na de eerste keer ook zonder internet.
Elk toestel bewaart zijn eigen saldo en jackpots.

## Een nieuwe versie zetten
Vervang `index.html` in de GitHub-repository; Vercel zet de nieuwe versie automatisch online.
Verhoog bij een nieuwe versie in `sw.js` de naam `hontislink-v15` naar `hontislink-v16` (enzovoort),
zodat telefoons de oude versie niet blijven gebruiken.
