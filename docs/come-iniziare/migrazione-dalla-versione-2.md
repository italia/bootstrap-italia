---
layout: docs
title: Migrazione dalla versione 2
description: Questa guida ti aiuterà ad aggiornare i tuoi progetti da Bootstrap Italia 2 alla versione 3.
group: come-iniziare
toc: true
---

{% capture beta_warning %}
### ⚠️ Versione Beta

Work in progress.

{% endcapture %}{% include callout.html content=beta_warning type="warning" %}

## Novità

### Il sistema completo di design tokens e CSS custom properties

Bootstrap Italia 3 usa il sistema completo di [design tokens del Design system .italia](https://designers.italia.it/design-system/fondamenti/design-tokens/) come valori predefiniti per le CSS custom properties, sostituendo le variabili Sass delle versioni precedenti:

- Coerenza visiva garantita con le altre risorse del Design system .italia.
- Allineamento completo (con automazioni) con il repository [Design Tokens Italia](https://github.com/italia/design-tokens-italia/).
- Personalizzazione semplificata tramite CSS custom properties.
- Bundle CSS ottimizzato.

[Vai alla scheda dedicata ai design tokens]({{ site.baseurl }}/docs/personalizzare-la-libreria/design-token/)

### La nuova architettura Sass modulare compatibile con Dart Sass v3.0

Bootstrap Italia 3 migra il sistema di build interno degli stili da `@import` a `@use`/`@forward`, adottando un sistema dichiarativo moderno in linea con gli standard Sass e già compatibile con il futuro Dart Sass v3.0.

- Risoluzione dei warning di build relativi alle funzioni e agli import deprecati.
- Codice sorgente Sass organizzato in moduli espliciti con dipendenze dichiarate, per un più facile controllo dello scope e migliore manutenibilità.
- Integrazione nativa con Design Tokens Italia tramite variabili Sass in `_root.scss`, senza impatto sul CSS compilato, anzi con bundle CSS ottimizzato.

### Le nuove versioni del carattere Titillium

Bootstrap Italia 3 estende il supporto della [tipografia del Design system .italia](https://designers.italia.it/design-system/fondamenti/tipografia/), mantenendo retro-compatibiltà con le implementazioni precedenti: 
- Supporto per il carattere tipografico alternativo al Titillium Web (default): [Titillium Sans Pro](https://github.com/chialab/titillium_pro).
- Introduzione di un sistema parametrico di caricamento.

[Vai alla scheda dedicata ai font]({{ site.baseurl }}/docs/come-iniziare/font/)

### Il nuovo aspetto dei componenti per form

Bootstrap Italia 3 cambia l'aspetto dei componenti per costruire moduli (nello specifico: input, select e toggle) per essere coerenti con il nuovo UI Kit Italia v4.

[Vai alla sezione dedicata ai form]({{ site.baseurl }}/docs/form/introduzione/)

--- 

## Breaking change globali

### CSS custom properties basate su Design Tokens Italia

Dalla versione 2 alla versione 3 si passa dalle variabili SCSS alle CSS custom properties (anche chiamate variabili CSS). Queste sono documentate nella scheda di ciascun componente alla voce Properties, e nel relativo file `.scss`. Le nuove custom properties di Bootstrap Italia referenziano l'ultima versione dei design token, disponibile sul repository [Design Tokens Italia](https://github.com/italia/design-tokens-italia/).

Alcuni esempi:

- **Da variabili SCSS a CSS custom properties***
  - Versione 2: `$primary`, `$secondary`, `$font-size-base`
  - Versione 3: `--bsi-color-primary`, `--bsi-color-secondary`, `--bsi-font-size-base`

- **Tipografia**
  - Versione 2: `$font-family-sans-serif`, `$headings-font-weight`
  - Versione 3: `--bsi-font-family-*`, `--bsi-font-weight-*`, `--bsi-font-size-*`

- **Ombreggiature**
  - Versione 2: `$box-shadow`, `$box-shadow-sm`, `$box-shadow-lg`
  - Versione 3: `--bsi-elevation-*` (low, medium, high)

- **Anello di focus**
  - Versione 2: `$focus-outline-color-in`, `$focus-outline-color-out`, `$focus-outline-color`
  - Versione 3: `--bsi-focus-inner-color` e `--bsi-focus-outer-color` per i colori, `--bsi-focus-inner-width` e `--bsi-focus-outer-width` per gli spessori dei due anelli. `--bsi-color-outline-focus` è deprecata: usa `--bsi-focus-outer-color`.
  - Se personalizzi i colori, mantieni tra i due anelli un contrasto di almeno 9:1: così almeno uno dei due resta visibile su qualunque sfondo ([tecnica WCAG C40](https://www.w3.org/WAI/WCAG22/Techniques/css/C40)).

- **Raggi dei bordi**
  - Versione 2: `$border-radius-*`, `--bs-border-radius`, `--bs-border-radius-sm`, `-lg`, `-xl`, `-2xl`, `-pill`
  - Versione 3: `--bsi-radius-smooth` (4px), `--bsi-radius-rounded`, `--bsi-radius-circle`. La scala `--bsi-border-radius-*` di Bootstrap non è più esposta: `--bsi-border-radius` diventa `--bsi-radius-smooth`, le altre non hanno un equivalente diretto.

- **Altezza dei campi dei form**
  - Versione 2: `$input-height`
  - Versione 3: `--bsi-form-control-height`

Le CSS custom properties di ogni componente sono documentate nella tabella Properties delle relative schede di dettaglio. 

### Variabili Sass, mixin e funzioni rimossi

La versione 3 non usa più le variabili Sass come superficie di personalizzazione: colori, tipografia, spaziature e stati dei componenti si cambiano con le CSS custom properties. Le variabili Sass della versione 2 che non hanno più effetto sul CSS compilato sono state rimosse da `base/_variables.scss` e `base/_config.scss`. Se il tuo progetto ne ridefinisce una, sostituiscila con la custom property corrispondente: con `@use … with (…)` una variabile rimossa dà errore di compilazione, con `@import` resta senza effetto.

Per chi compila Bootstrap Italia dal sorgente o ne mantiene un fork resta un piccolo insieme di variabili Sass di configurazione con `!default`.

Alcune corrispondenze frequenti:

| Versione 2 | Versione 3 |
|---|---|
| `$header-center-bg-color` | `--bsi-header-center-background` |
| `$header-slim-bg-color` | `--bsi-header-slim-background` |
| `$card-link-color` | `--bsi-card-link-color` |
| `$color-text-primary-hover` | `--bsi-color-link-hover` |

Sono stati rimossi anche mixin e funzioni che non venivano più usati:

- mixin: `alert-variant`, `button-variant`, `button-outline-variant`, `button-size`, `color-scheme`, `gradient-x`, `gradient-y`, `gradient-directional`, `gradient-x-three-colors`, `gradient-y-three-colors`, `gradient-radial`, `pagination-size`, `resizable`, `text-emphasis-variant`;
- funzioni: `color-hover`, `hsb-with-brightness-modifier`, `map-get-multiple`, `map-merge-multiple`, `url-friendly-color`, `varify`.

Restano i mixin documentati in [Organizzare gli spazi]({{ site.baseurl }}/docs/organizzare-gli-spazi/introduzione/) e [Display]({{ site.baseurl }}/docs/organizzare-gli-spazi/display/): `media-breakpoint-only`, `media-breakpoint-between`, `visually-hidden-focusable`.

### Convenzioni di naming

Bootstrap Italia 3 adotta convenzioni chiare per distinguere classi CSS e variabili:

**Classi CSS**
- Classi Bootstrap standard: **nessun prefisso** (es. `.btn`, `.alert`)
- Classi specifiche Bootstrap Italia: prefisso **`it-*`** (es. `.it-header`, `.it-card`)

**CSS custom properties (variabili CSS)**
- Variabili Bootstrap Italia: prefisso **`--bsi-*`** (es. `--bsi-color-primary`)
- Variabili Bootstrap 5 native: prefisso **`--bs-*`** (es. `--bs-primary`)

Questa distinzione garantisce compatibilità con Bootstrap 5 ed evita conflitti di naming.

### Font loading JS

- **API loadFonts()**
  - Versione 2: `loadFonts('/fonts')`
  - Versione 3: `loadFonts('/fonts', { titillium: 'web' })` o `{ titillium: 'pro' }` per il secondo parametro. Retro-compatibile anche la versione senza il secondo parametro che carica "web" come predefinito. 

### Plugin JavaScript rimossi

- **Toast**: il plugin `Toast` non è più incluso né esportato (`bootstrap.Toast`, `import { Toast } from 'bootstrap-italia'`). Gli stili del componente erano già stati rimossi. Per i messaggi a comparsa usa il componente [Notification]({{ site.baseurl }}/docs/componenti/notification/).

### Stili rimossi

- **Select personalizzata (bootstrap-select)**: non ci sono più gli stili di `.bootstrap-select-wrapper` e `.bootstrap-select`, con le regole collegate su `.btn-light`. Il plugin e il suo markup non facevano parte della libreria già dalla versione 2 e questi stili non erano documentati. Usa la [select]({{ site.baseurl }}/docs/form/select/) nativa o l'[autocompletamento]({{ site.baseurl }}/docs/form/autocompletamento/).

## Breaking change componenti
Il markup e i css di molti componenti sono cambiati. Consulta le schede di documentazione dettagliata di ogni componente e fai riferimento al paragrafo "Breaking changes" per approfondire i cambiamenti al markup.

[Esplora la lista dei componenti con il markup cambiato rispetto alla v2]({{ site.baseurl }}/docs/breaking-change/)

## Supporto browser
_Paragrafo da definire_

## Compatibilità con Design system .italia
_Paragrafo da definire_

---

## Guida pratica alla migrazione dalla versione 2

### Aggiornamento dipendenze

```bash
# Aggiorna il pacchetto
npm install bootstrap-italia@^3.0.0
```

### Aggiornamento SCSS

```bash
// Nel tuo main.scss, sostituisci:
@import "~bootstrap-italia/src/scss/bootstrap-italia.scss";

// Con (se usi variabili personalizzate):
// Importa i tuoi token personalizzati DOPO
@import "~bootstrap-italia/src/scss/bootstrap-italia.scss";
@import "custom-tokens";
```

### Da variabili personalizzate a CSS custom properties

```bash
// ❌ Versione 2
$primary: #0066cc;
$font-size-base: 1rem;

// ✅ Versione 3
:root {
  --bsi-color-primary: #0066cc;
  --bsi-font-size-base: 1rem;
}
```

### _Altri passaggi da definire_
_Paragrafo da definire_

### Verifica la migrazione
1. Verifica la resa e la funzionalità di tutti i componenti sui browser supportati e a diverse risoluzioni, fattori di ingrandimento e uso con tastiera e lettori di schermo.
2. Verifica l'accessibilità tecnica per la conformità alle WCAG 2.2 seguendo ad esempio le indicazioni dettagliate del *Workflow per migliorare lo sviluppo dei componenti di .italia* disponibile dalla scheda [fondamento accessibilità](https://designers.italia.it/design-system/fondamenti/accessibilita/).
3. Controlla le performance del bundle aggiornato.

<!-- ### Usa il tool di migrazione - Lint (desiderata)

```bash
# Tool per identificare classi obsolete (v2) nei tuoi file migrati 
npm run bootstrap-italia-v3-migration-checker src/
``` -->

## Serve aiuto?
Hai incontrato problemi di migrazione, o vuoi suggerire un miglioramento? 

- [Apri una segnalazione sul repository](https://github.com/italia/bootstrap-italia/issues)

---

**Per migrazioni da versioni più vecchie della v2, è ancora disponibile la precedente [guida per la migrazione da 1 a 2](/docs/come-iniziare/migrazione-dalla-versione-1/).** Considera che questa non tiene di conto di tutte le breaking change poi occorse nella vita della v2, che puoi recuperare dalla pagina di documentazione delle [breaking change]({{ site.baseurl }}/docs/breaking-change/).