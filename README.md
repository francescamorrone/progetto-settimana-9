# Netflix Clone

Un clone dell'interfaccia di Netflix sviluppato con React e React-Bootstrap. L'applicazione riproduce l'estetica e le funzionalità di base della celebre piattaforma di streaming, integrando due database esterni per mostrare contenuti dinamici e una sezione in evidenza interattiva.

## Struttura delle Directory

Di seguito è riportato l'albero principale delle directory del progetto:

```text
progetto-settimana-9/
├── public/
│   └── logo-netflix.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AddComment.jsx
│   │   ├── CommentArea.jsx
│   │   ├── CommentList.jsx
│   │   ├── ErrorAlert.jsx
│   │   ├── GenresToolbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Loading.jsx
│   │   ├── MovieGallery.jsx
│   │   ├── MovieModal.jsx
│   │   ├── MyFooter.jsx
│   │   ├── MyNavbar.jsx
│   │   ├── Poster.jsx
│   │   ├── SingleComment.jsx
│   │   └── SingleMovie.jsx
│   ├── styles/
│   │   ├── App.css
│   │   └── index.css
│   ├── App.jsx
│   ├── config.js
│   ├── gallerie.js
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Funzionalità Principali

* **Gallerie Dinamiche:** Il caricamento asincrono di film da OMDb permette di visualizzare locandine organizzate per categorie (es. Matrix, Dune, Star Wars).
* **Ricerca in Tempo Reale:** Un motore di ricerca integrato nella navbar restituisce i risultati istantaneamente in una galleria dedicata man mano che l'utente digita.
* **Sistema di Commenti:** Ogni film include una modale interattiva in cui gli utenti possono leggere, scrivere ed eliminare recensioni (collegate a un'API esterna di backend).
* **Design Responsive:** L'interfaccia si adatta fluidamente a schermi mobili e desktop, replicando i gradienti, le animazioni hover e la navigazione tipici del vero Netflix.

## 🌟 Funzionalità Extra Aggiuntive

Rispetto alla versione base del progetto, questa applicazione include delle funzionalità aggiuntive:

* **Integrazione TMDB (The Movie Database):** Oltre a OMDb, il progetto utilizza l'API di TMDB per ottenere metadati in italiano e immagini in alta risoluzione (backdrop) per la sezione in evidenza.
* **Hero Section Dinamica:** L'app individua automaticamente il film attualmente più popolare su Netflix Italia e lo inserisce nella testata (Hero).
* **Trailer in Background (YouTube):** La Hero section estrae automaticamente il trailer ufficiale associato al film in evidenza e lo riproduce silenziosamente in loop sullo sfondo tramite un iframe invisibile di YouTube, ricreando l'esperienza cinematografica del sito originale.
* **Navbar Trasparente con Gradiente:** La barra di navigazione sfrutta un gradiente CSS e il posizionamento fisso per far scivolare fluidamente le locandine dei film sotto di essa durante lo scorrimento della pagina.

## Stack Tecnologico

* **Frontend:** React (Class Components)
* **Styling:** CSS puro e React-Bootstrap
* **API Utilizzate:** OMDb API (Gallerie), TMDB API (Hero & Trailer), Strive Comments API (Recensioni)
* **Build Tool:** Vite