# 🧠 Antigravity Dev Guide

Questo file fornisce contesto persistente all'AI assistant per tutti i progetti frontend.
Caricalo sempre all'inizio di ogni sessione in Antigravity.

---

## 👤 Profilo sviluppatore

- **Livello**: Principiante intermedio
- **Competenze solide**: HTML, CSS (Vanilla)
- **In apprendimento**: React, Vite, CSS Modules, Radix UI
- **Approccio**: Studio pratico — imparare costruendo progetti reali
- **Modalità di lavoro**: L'AI genera il codice, io lo rivedo e approvo prima di ogni azione

---

## 🎯 Tipologie di progetto

I progetti su cui lavoro rientrano principalmente in queste categorie:

- Siti vetrina e landing page
- Web app (dashboard, tool interni)
- E-commerce
- Portfolio personale

---

## 🛠️ Stack tecnologico

| Tecnologia | Utilizzo |
|---|---|
| Vite | Build tool e ambiente di sviluppo veloce |
| React | Componenti e logica SPA (in apprendimento) |
| CSS Modules (Vanilla CSS) | Stile flessibile, custom e senza conflitti |
| Radix UI | Componenti headless accessibili (per design premium) |

> **Nota per l'AI**: Preferisco soluzioni semplici e leggibili. Se esistono due modi per fare una cosa, scegli quello più facile da capire per chi sta imparando, spiegandomi brevemente perché.

---

## 📁 Struttura cartelle standard

Usa sempre questa struttura per i progetti. È lo standard corporate più diffuso.

```
my-project/
├── public/
│   ├── favicon.ico
│   └── index.html          # Solo per progetti vanilla
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   ├── components/         # Componenti riutilizzabili
│   │   └── Button/
│   │       ├── Button.jsx
│   │       └── Button.css
│   ├── pages/              # Una cartella per pagina/route
│   │   └── Home/
│   │       ├── Home.jsx
│   │       └── Home.css
│   ├── styles/
│   │   ├── base.css        # Reset, variabili CSS, tipografia
│   │   └── utilities.css   # Classi helper globali
│   ├── utils/              # Funzioni helper pure (nessun UI)
│   └── main.jsx            # Entry point
├── .gitignore
├── package.json
└── README.md
```

---

## 📝 Convenzioni di codice

### Lingua
- **Nomi di file, variabili, funzioni, classi CSS**: inglese
- **Commenti nel codice**: italiano
- **Prompt e istruzioni all'AI**: italiano

### Naming conventions

| Elemento | Convenzione | Esempio |
|---|---|---|
| Componenti React | PascalCase | `ProductCard.jsx` |
| Funzioni / variabili JS | camelCase | `getUserData()` |
| Classi CSS | kebab-case | `.card-title` |
| Costanti | UPPER_SNAKE_CASE | `MAX_ITEMS` |
| Cartelle | kebab-case | `product-card/` |

### Regole generali
- Preferire **funzioni piccole e con un solo scopo**
- Ogni componente React in una **propria cartella** con il suo file CSS (Module)
- Nessun stile inline — usare sempre CSS Modules e composizione di classi
- Variabili CSS per colori, font e spaziature centralizzate in `base.css`

---

## 💬 Come comunicare con me (istruzioni per l'AI)

1. **Spiega prima, poi scrivi codice** — dimmi cosa stai per fare e perché
2. **Un passo alla volta** — non generare tutto il progetto in un colpo solo
3. **Usa commenti in italiano** nel codice per spiegare i passaggi non ovvi
4. **Segnala se faccio un errore** — correggimi con gentilezza e spiegami il perché
5. **Suggerisci alternative** solo se c'è una ragione pratica concreta
6. **Non usare librerie esterne** senza chiedermelo prima

---

## 🔁 Prompt riutilizzabili

Copia e incolla questi prompt all'inizio di task specifici.

### Nuovo componente
```
Crea il componente [NomeComponente] in React.
- Props: [elenca le props]
- Stile: CSS Module (es. `[NomeComponente].module.css`)
- Componenti UI: Utilizza Radix UI se serve accessibilità complessa
- Segui la struttura cartelle del mio dev guide
- Aggiungi commenti in italiano per i passaggi principali
```

### Nuova pagina
```
Crea la pagina [NomePagina] seguendo la struttura del mio dev guide.
- Scopo della pagina: [descrivi]
- Sezioni da includere: [elenca]
- Stile coerente con il resto del progetto
```

### Debug / fix
```
Ho questo errore: [incolla errore]
File coinvolto: [nome file]
Cosa stavo cercando di fare: [descrivi]
Spiegami il problema in italiano e proponi una soluzione
```

### Revisione codice
```
Rivedi questo codice e dimmi:
1. Cosa funziona bene
2. Cosa miglioreresti e perché
3. Ci sono errori o cattive pratiche?
Rispondimi in italiano.
[incolla codice]
```

---

## ⚠️ Cose da NON fare (per l'AI)

- Non generare l'intero progetto tutto insieme
- Non usare TypeScript (non lo conosco ancora)
- Non usare librerie o framework non elencati nello stack senza chiedermi
- Non aggiungere complessità non necessaria
- Non dare per scontato che io conosca termini tecnici — spiegali sempre

---

## 📚 Appunti e Best Practice (Storico Progetti)

Durante lo sviluppo dei progetti, abbiamo stabilito queste regole pratiche:

### Configurazione & Ambiente (Windows)
- **Esecuzione comandi**: Usare sempre `npm.cmd` e `npx.cmd` al posto di `npm` o `npx` nel terminale generato dall'AI, per evitare blocchi causati dalla *Execution Policy* di PowerShell su Windows.

### Tecnologie Specifiche
- **CSS Modules & Vanilla CSS**: Sfruttare al massimo le variabili CSS (`var(--nome)`) in `base.css` per mantenere coerenza nel design. Evitare stili globali se non per reset o helper essenziali.
- **Radix UI**: Usare i componenti headless (es. Dialog, DropdownMenu) come base per l'accessibilità, applicando il nostro stile premium tramite CSS Modules.
- **Design Premium**: Puntare su palette curate, ombre morbide, gradienti eleganti e micro-interazioni fluide. *(Storico: per lo stile "Notion", usare palette dedicate, bordi sottili e mix Sans-serif/Serif)*.

### Sviluppo & React
- **Struttura Dati (Mock)**: Anche per dati finti, preferire sempre **strutture ad oggetti** rispetto a stringhe generiche. Ad esempio, per gli ingredienti usare `{ amount: 100, unit: "g", name: "Farina" }` invece di `"100g di farina"`. Questo permette all'AI e al codice di fare operazioni matematiche (es. ricalcolare le porzioni) in modo preciso e senza parser complessi.
- **Routing Semplificato**: Prima di introdurre librerie come `react-router-dom`, usare un routing manuale basato su `useState` all'interno di `App.jsx` per passare tra viste diverse (es. `Home` -> `Recipe`). Questo approccio mantiene l'architettura semplice e aiuta a consolidare le logiche base di React.

---

*Ultimo aggiornamento: Aprile 2026 (Progetto Ricettario aggiunto)*
