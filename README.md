# Klik — MVP

Een datingapp-MVP: profielen, swipen/matchen, chat en Google-login, gebouwd met React (Vite) en Supabase.

## 1. Project openen

1. Pak deze map uit en open 'm in VS Code.
2. Installeer dependencies:
   ```
   npm install
   ```

## 2. Supabase project aanmaken

1. Ga naar [supabase.com](https://supabase.com) en maak een gratis project aan.
2. Ga naar **SQL Editor** en plak de inhoud van `supabase/schema.sql`. Klik op **Run**.
   Dit maakt alle tabellen (`profiles`, `swipes`, `matches`, `messages`, `blocks`, `reports`), de matching-trigger en de beveiligingsregels (RLS) aan.
3. Ga naar **Project Settings → API** en kopieer:
   - **Project URL**
   - **anon public key**
4. Kopieer `.env.example` naar `.env` en vul deze twee waarden in.

## 3. Google-login instellen

1. Ga naar de [Google Cloud Console](https://console.cloud.google.com/) → maak een project (of gebruik een bestaand project).
2. Ga naar **APIs & Services → OAuth consent screen** en stel deze in (extern, testgebruikers toevoegen tijdens ontwikkeling).
3. Ga naar **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
   - Type: **Web application**
   - Authorized redirect URI: gebruik de URL die Supabase je geeft (zie volgende stap) — meestal:
     `https://<jouw-project-ref>.supabase.co/auth/v1/callback`
4. Kopieer de **Client ID** en **Client Secret**.
5. Ga in Supabase naar **Authentication → Providers → Google**, zet 'm aan en plak Client ID + Secret. Sla op.
6. Ga in Supabase naar **Authentication → URL Configuration** en zet je **Site URL** op `http://localhost:5173` (voor lokaal testen).

## 4. Starten

```
npm run dev
```

Open `http://localhost:5173`. Klik op "Doorgaan met Google" — je wordt nu écht doorgestuurd naar Google en na inloggen terug naar de app, waarna je het onboardingscherm ziet.

## Projectstructuur

```
klik-app/
├── supabase/
│   └── schema.sql          # Database-tabellen, matching-trigger, RLS-policies
├── src/
│   ├── assets/
│   │   └── klik-logo.png
│   ├── components/         # Herbruikbare UI-onderdelen
│   ├── context/
│   │   └── AuthContext.jsx # Sessie, profiel, Google sign-in
│   ├── lib/
│   │   ├── supabase.js     # Supabase client
│   │   └── dating.js       # Alle database-calls (deck, swipes, matches, chat)
│   ├── screens/            # De volledige schermen (login, swipe, matches, chat...)
│   ├── theme.js             # Kleuren, fonts, gedeelde stijlen
│   ├── App.jsx              # Routing op basis van auth-status
│   └── main.jsx
├── .env.example
└── package.json
```

## Wat is er al écht gekoppeld?

- ✅ Google-login via Supabase Auth
- ✅ Profiel aanmaken/opslaan in de database
- ✅ Swipen schrijft naar de database, matching gebeurt via een database-trigger
- ✅ Matches en chatberichten worden opgehaald uit Supabase
- ✅ Chat werkt real-time (Supabase Realtime) — berichten verschijnen direct bij de ander
- ✅ Blokkeren en rapporteren schrijven naar de database

## Nog te doen voor een écht MVP-lancering

- **Foto's uploaden**: er is nu alleen een gekleurde placeholder met initiaal. Gebruik [Supabase Storage](https://supabase.com/docs/guides/storage) voor profielfoto's.
- **Filters echt laten werken**: `FiltersScreen` bewaart filters nu lokaal; koppel ze aan de query in `fetchDeck()` in `src/lib/dating.js`.
- **Geblokkeerde gebruikers verbergen**: zorg dat `fetchDeck()` en `fetchMatches()` rekening houden met de `blocks`-tabel.
- **Profielverificatie**: bijvoorbeeld via een selfie-check of telefoonnummer-verificatie.
- **Locatie**: nu is `city` een los tekstveld; voor echte "in de buurt"-matching heb je coördinaten en een geo-query nodig (bijv. PostGIS in Supabase).
- **Moderatie**: een simpel dashboard of proces om rapportages (`reports`-tabel) te bekijken en op te volgen.
- **Deployen**: bijvoorbeeld naar Vercel of Netlify (`npm run build` en de `dist`-map hosten), met dezelfde env-variabelen ingesteld in het hosting-platform.
# klik-app-mvp
