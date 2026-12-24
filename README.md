# HONTISLINK

Fruitautomaat met uitschuivende rollen en Golden Spins, gespeeld met speelgeld.
Een statische website met één kleine serverfunctie (`api/scores.js`) voor de gedeelde ranglijst. Geen build-stap.

## Op Vercel zetten

**Via GitHub (geen installatie nodig)**
1. Maak op github.com een nieuwe repository, bijvoorbeeld `hontislink`.
2. Kies "uploading an existing file" en sleep de inhoud van deze map erin
   (index.html, manifest.webmanifest, sw.js, vercel.json en de mappen icons en api). Klik op Commit.
3. Ga naar vercel.com, log in met GitHub en kies Add New → Project.
4. Kies de repository `hontislink` en klik op Deploy. Je hoeft niets in te stellen.
5. Na een halve minuut krijg je een adres zoals `hontislink.vercel.app`.

**Via de opdrachtregel**
```
cd hontislink
npx vercel --prod
```

## De ranglijst aanzetten (eenmalig)
De ranglijst bewaart de cijfers van alle spelers in een kleine gratis database.
1. Open je project op vercel.com en kies het tabblad **Storage**.
2. Kies **Create Database** (of Browse Marketplace) → **Upstash** → **Redis**, gratis plan, en koppel hem aan dit project.
3. Vercel zet de sleutels (`KV_REST_API_URL` en `KV_REST_API_TOKEN`) zelf klaar.
4. Ga naar **Deployments** en kies bij de laatste versie **⋯ → Redeploy**.

Zonder deze database werkt het spel gewoon, alleen meldt de ranglijst dan dat hij niet bereikbaar is.
Spelers verschijnen op de lijst zodra ze in de app (Instellingen → Ranglijst) een naam invullen.

## Op de telefoon zetten
- iPhone/iPad: open het adres in Safari → Deel-knop → "Zet op beginscherm".
- Android: open het adres in Chrome → menu (⋮) → "App installeren" of "Toevoegen aan startscherm".

De app opent dan schermvullend met een eigen icoon, en werkt na de eerste keer ook zonder internet.
Elk toestel bewaart zijn eigen saldo en jackpots.

## Een nieuwe versie zetten
Vervang `index.html` (en `sw.js`; de map `api` alleen als die nog niet op GitHub staat) in de GitHub-repository; Vercel zet de nieuwe versie automatisch online.
Verhoog bij een nieuwe versie in `sw.js` de naam `hontislink-v30` naar `hontislink-v31` (enzovoort),
zodat telefoons de oude versie niet blijven gebruiken.
