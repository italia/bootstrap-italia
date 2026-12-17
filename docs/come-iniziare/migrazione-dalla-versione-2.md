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
  - Versione 3: `--bsi-color-background-primary`, `--bsi-color-background-secondary`, `--bsi-body-font-size`. Il colore primario ha una custom property per ogni uso (`--bsi-color-text-primary`, `--bsi-color-border-primary`, `--bsi-icon-primary`, …), vedi [Colori]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/).

- **Tipografia**
  - Versione 2: `$font-family-sans-serif`, `$headings-font-weight`
  - Versione 3: `--bsi-font-sans`, `--bsi-font-serif`, `--bsi-font-mono`, `--bsi-font-weight-*`, `--bsi-font-size-*`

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

- **Grigi**
  - Versione 2: `--bs-gray-100`…`--bs-gray-900` (nelle beta della versione 3 `--bsi-gray-100`…`--bsi-gray-900`)
  - Versione 3: i token `--bsi-color-*`, ad esempio `--bsi-color-background-muted` (il grigio 100), `--bsi-color-background-subtle` (300) e `--bsi-color-text-base` (900), vedi [Colori]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/).

- **Custom properties di Bootstrap rimosse senza sostituto**
  - Versione 2: `--bs-modal-box-shadow`, `--bs-progress-box-shadow`, `--bs-border-color-translucent`, `--bs-dropdown-inner-border-radius`
  - Versione 3: rimosse, senza sostituto. Le ombre della modale e della barra di avanzamento e il raggio interno del menu a tendina non li applicava nessuna regola: la modale e la barra di avanzamento non hanno ombra e il raggio interno serviva solo a un menu senza padding verticale. `--bs-border-color-translucent` dava il colore al bordo della modale e alla freccia del popover: nella versione 3 la modale non ha bordo e il popover, freccia compresa, usa `--bsi-popover-border-color`.

- **Icona e focus dell'accordion**
  - Versione 2: `--bs-accordion-btn-icon`, `--bs-accordion-btn-active-icon`, `--bs-accordion-btn-icon-transform`, `--bs-accordion-btn-icon-transition`, `--bs-accordion-btn-focus-border-color`, `--bs-accordion-btn-focus-box-shadow` (nelle beta della versione 3 `--bsi-accordion-btn-…`)
  - Versione 3: rimosse, senza sostituto. Con il markup documentato (`.accordion-header .accordion-button`) non avevano effetto: lo chevron è disegnato come maschera e segue il colore del testo del pulsante (`--bsi-accordion-btn-color`, `--bsi-accordion-active-color`), il focus da tastiera usa l'anello `--bsi-focus-*`. Resta `--bsi-accordion-btn-icon-width`, che regola la dimensione dei segni più e meno della variante con l'icona a sinistra.

Le CSS custom properties di ogni componente sono documentate nella tabella Properties delle relative schede di dettaglio. 

### Classi di utility dei colori

Le classi di utility legate alla palette dei colori della versione 2 sono state rimosse: `.primary-bg`, `.primary-color`, `.primary-border-color`, `.white-*`, le famiglie `analogue-*`, `complementary-*`, `neutral-*`, `lightgrey-*` e le varianti numerate (ad esempio `.primary-bg-a6`). Al loro posto si usano le classi `.text-*`, `.bg-*`, `.border-*` e le variabili CSS dei colori.

[Vai alla tabella delle classi rimosse e dei sostituti]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/#classi-rimosse)

Le classi `.text-*` e `.bg-*` leggono le variabili CSS semantiche `--bsi-color-*`: se sovrascrivi un token su `:root`, cambiano insieme ai componenti. Restano le classi che hanno un token, elencate in [Utility colori]({{ site.baseurl }}/docs/utilities/colori/); le altre sono state rimosse.

| Versione 2 | Versione 3 |
|---|---|
| `.text-info`, `.bg-info` | Invariate, alias di `.text-secondary` e `.bg-secondary` (stesso colore) |
| `.text-light` | `.text-white` |
| `.bg-light` | Invariata nel nome, ora legge `--bsi-color-background-muted` (grigio chiaro) |
| `.text-100`…`.text-900`, `.bg-100`…`.bg-900` | Rimosse. Usa i token, ad esempio `--bsi-color-background-muted`, `--bsi-color-background-subtle`, `--bsi-color-text-base` |
| `.bg-body` | `.bg-white` |
| `.text-black-50`, `.text-white-50` | Rimosse. Ad esempio `color: color-mix(in srgb, var(--bsi-color-black) 50%, transparent);` |
| `.text-opacity-*`, `.bg-opacity-*` | Rimosse. Usa `color-mix()` con il token, ad esempio `background-color: color-mix(in srgb, var(--bsi-color-background-primary) 50%, transparent);` |
| `.text-bg-*` | `.text-*` insieme a `.bg-*`, ad esempio `.text-white.bg-primary` |
| `.list-group-item-primary` e le altre varianti di colore della list group | Rimosse, nessun sostituto diretto |
| `.link-*`, `.point-aside-*`, `.rating-list-*` per i colori rimossi | Rimosse. Al posto di `.point-aside-info` usa `.point-aside-secondary` |
| `--bs-primary`…`--bs-white`, `--bs-100`…`--bs-900` (nelle beta della versione 3 `--bsi-primary`…`--bsi-900`) | Rimosse. Usa i token `--bsi-color-text-*` e `--bsi-color-background-*`. Restano `--bsi-black` e `--bsi-white`, alias di `--bsi-color-black` e `--bsi-color-white` |
| `--bs-primary-rgb` e le altre `--bs-*-rgb` (nelle beta della versione 3 `--bsi-*-rgb`) | Rimosse. Per un colore con trasparenza usa `color-mix()` con il token |
{: .table .mb-4}

### Variabili Sass, mixin, funzioni e file rimossi

La versione 3 non usa più le variabili Sass come superficie di personalizzazione: colori, tipografia, spaziature e stati dei componenti si cambiano con le CSS custom properties. Le variabili Sass della versione 2 che non hanno più effetto sul CSS compilato sono state rimosse da `base/_variables.scss` e `base/_config.scss`. Se il tuo progetto ne ridefinisce una, sostituiscila con la custom property corrispondente: con `@use … with (…)` una variabile rimossa dà errore di compilazione, con `@import` resta senza effetto.

Per chi compila Bootstrap Italia dal sorgente resta configurabile solo un piccolo insieme di [variabili Sass di configurazione](#variabili-sass-di-configurazione). Le altre variabili rimaste nei file non hanno più `!default` e non si possono ridefinire.

Alcune corrispondenze frequenti:

| Versione 2 | Versione 3 |
|---|---|
| `$breadcrumb-divider`, `$breadcrumb-divider-flipped` | Nessuna: il separatore delle breadcrumb si scrive nel markup, vedi la scheda [Breadcrumbs]({{ site.baseurl }}/docs/menu-di-navigazione/breadcrumbs/) |
| `$header-center-bg-color` | `--bsi-header-center-background` |
| `$header-slim-bg-color` | `--bsi-header-slim-background` |
| `$card-link-color` | `--bsi-card-link-color` |
| `$color-text-primary-hover` | `--bsi-color-link-hover` |
| `$font-sizes`, `$h1-font-size`…`$h6-font-size` | `--bsi-heading-1-font-size`…`--bsi-heading-6-font-size` |
| `$white`, `$black` | `--bsi-color-white`, `--bsi-color-black` (per il testo su fondo scuro `--bsi-color-text-inverse`) |
| `$text-muted` | `--bsi-color-text-muted` |
| `$border-width` | `--bsi-border-width` |
| `$small-font-size` | `--bsi-caption-font-size` (didascalie e testi di aiuto), `--bsi-label-font-size-s` (etichette piccole) |

Le mappe `$theme-colors`, `$colors` e `$grays` non generano più classi (vedi [Classi di utility dei colori](#classi-di-utility-dei-colori)) e sono state rimosse insieme alle variabili che servivano solo a loro, come `$secondary`, `$info`, `$warning`, `$light`, `$dark`, `$indigo`, `$teal` e `$gray-100`…`$gray-700`. I colori si cambiano con le CSS custom properties, vedi [Colori]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/).

Le mappe e le costanti che generano classi senza essere configurabili non sono più esposte da `base/_variables.scss`: `$position-values`, `$aspect-ratios`, `$escaped-characters`, `$font-weight-lighter`…`$font-weight-bolder` e `$line-height-base`, `-sm`, `-lg`. Le classi che ne derivano restano uguali; `.fw-light`, `.fw-normal`, `.fw-semibold`, `.fw-bold` e `.lh-base` leggono i token (`--bsi-font-weight-thin`, `-base`, `-solid`, `-strong`, `--bsi-body-leading`). Il punto d'ingresso `bootstrap-italia.scss` inoltra solo le [variabili Sass di configurazione](#variabili-sass-di-configurazione).

Le classi `.border-1`…`.border-5` sono state rimosse insieme alla mappa `$border-widths`. Nella versione 2 davano lo spessore del bordo di `.border` e delle classi dei lati; nelle beta della versione 3 non avevano effetto. Al loro posto ci sono `.border-double` (2px), `.border-thick` (4px) e `.border-broad` (8px), che seguono gli spessori di Design Tokens Italia; per gli altri spessori vedi [Bordi]({{ site.baseurl }}/docs/organizzare-gli-spazi/bordi/#spessore).

Sono stati rimossi anche mixin e funzioni che non venivano più usati:

- mixin: `alert-variant`, `button-variant`, `button-outline-variant`, `button-size`, `color-scheme`, `gradient-x`, `gradient-y`, `gradient-directional`, `gradient-x-three-colors`, `gradient-y-three-colors`, `gradient-radial`, `pagination-size`, `resizable`, `text-emphasis-variant`, `table-variant`, `deprecate`, `form-validation-state`, `form-validation-state-selector`, `caret`, `caret-down`, `caret-up`, `caret-end`, `caret-start`, `box-shadow`, `gradient-bg`, `border-radius`, `border-top-radius`, `border-end-radius`, `border-bottom-radius`, `border-start-radius`, `border-top-start-radius`, `border-top-end-radius`, `border-bottom-end-radius`, `border-bottom-start-radius` (scrivi le proprietà `border-*-radius` con le custom properties `--bsi-radius-*`), `list-group-item-variant`, `gradient-striped`;
- funzioni: `color-hover`, `hsb-with-brightness-modifier`, `map-get-multiple`, `map-merge-multiple`, `url-friendly-color`, `varify`, `valid-radius`, `color-contrast`, `contrast-ratio`, `luminance`, `opaque`, `tint-color`, `shade-color`, `shift-color`, `to-rgb`, `rgba-css-var`, `add`, `subtract`;
- RFS (Responsive Font Size), per intero: i mixin `rfs`, `font-size`, `padding`, `margin` e le varianti per lato (`padding-top`, `margin-bottom` e le altre), le funzioni `rfs-value` e `rfs-fluid-value`, le variabili `$rfs-*` e l'opzione `rfs` delle voci di `$utilities`. Scrivi la proprietà direttamente; per una dimensione fluida usa `clamp()`.

Restano i mixin documentati in [Organizzare gli spazi]({{ site.baseurl }}/docs/organizzare-gli-spazi/introduzione/) e [Display]({{ site.baseurl }}/docs/organizzare-gli-spazi/display/): `media-breakpoint-only`, `media-breakpoint-between`, `visually-hidden-focusable`.

Alcuni file Sass della versione 2 non ci sono più nella versione 3. Se il tuo progetto ne importava uno singolarmente, per esempio con `@import 'bootstrap-italia/src/scss/forms/form-range';`, togli l'import: per caricare i moduli della versione 3 vedi [Con SASS]({{ site.baseurl }}/docs/come-iniziare/installazione/#con-sass).

| File della versione 2 | Nella versione 3 |
|---|---|
| `components/_headerslimtheme.scss`, `_headercentertheme.scss`, `_headernavbar.scss`, `_headernavbartheme.scss` | Stili in `components/_header.scss` e `_headerslim.scss` |
| `components/_navigationtheme.scss` | Stili in `components/_navbar.scss` |
| `components/_navscrolltheme.scss` | Stili in `components/_navscroll.scss` |
| `components/_sidebarthemes.scss` | Stili in `components/_sidebar.scss` |
| `components/_point-list.scss` | Stili in `components/_timeline.scss` |
| `components/_calendar.scss` | Stili in `components/_carousel.scss` |
| `forms/_form-text.scss`, `forms/_form-check.scss` | Stili in `forms/_forms.scss` |
| `forms/_validation.scss`, `forms/_just-validate.scss` | Stili in `forms/_form-validation.scss` |
| `components/_card-old.scss` | Componente rimosso: usa la [card]({{ site.baseurl }}/docs/componenti/card/) |
| `components/_offcanvas.scss` | Componente rimosso, con le variabili `$offcanvas-transition-duration`, `$offcanvas-color`, `$offcanvas-backdrop-bg`, `$offcanvas-backdrop-opacity`, `$zindex-offcanvas-backdrop`, `$modal-content-color`, `$modal-backdrop-bg` e `$modal-backdrop-opacity`: usa la [modale laterale]({{ site.baseurl }}/docs/componenti/modale/#allineamento-a-sinistra). Lo sfondo della modale si personalizza con `--bsi-backdrop-bg` e `--bsi-backdrop-opacity` |
| `components/_toasts.scss` | Componente rimosso: usa [Notification]({{ site.baseurl }}/docs/componenti/notification/) |
| `components/_pager.scss`, `forms/_labels.scss`, `forms/_form-range.scss`, `forms/_floating-labels.scss` | Nessun file corrispondente |
| `base/mixins/_alert.scss`, `_border-radius.scss`, `_box-shadow.scss`, `_buttons.scss`, `_caret.scss`, `_color-scheme.scss`, `_deprecate.scss`, `_forms.scss`, `_list-group.scss`, `_pagination.scss`, `_resize.scss`, `_table-variants.scss`, `_text-emphasis.scss`, `_gradients.scss` | Mixin rimossi, elencati sopra |
| `base/vendor/_rfs.scss` | RFS rimosso, vedi sopra |

Le classi definite solo nei file senza corrispondente, come `.form-range` e `.col-form-label`, nella versione 3 non hanno stili.

Anche le classi di validazione di Bootstrap `.valid-feedback`, `.invalid-feedback`, `.valid-tooltip` e `.invalid-tooltip` non hanno più stili propri: resta solo un margine a sinistra su `.valid-feedback` e `.invalid-feedback`. I messaggi si scrivono con `form-feedback text-danger` o `form-feedback text-success`, vedi [Validazione]({{ site.baseurl }}/docs/form/introduzione/#validazione). Con loro è stata rimossa la mappa `$form-validation-states`, insieme alle variabili `$form-feedback-*`, `$success`, `$danger`, `$red`, `$green`, `$red-accessible` e `$green-accessible`.

### Convenzioni di naming

Bootstrap Italia 3 adotta convenzioni chiare per distinguere classi CSS e variabili:

**Classi CSS**
- Classi Bootstrap standard: **nessun prefisso** (es. `.btn`, `.alert`)
- Classi specifiche Bootstrap Italia: prefisso **`it-*`** (es. `.it-header`, `.it-card`)

**CSS custom properties (variabili CSS)**
- Prefisso **`--bsi-*`** per tutte (es. `--bsi-color-text-primary`). Le custom properties `--bs-*` della versione 2 non esistono più.

### Font loading JS

- **API loadFonts()**
  - Versione 2: `loadFonts('/fonts')`
  - Versione 3: `loadFonts('/fonts', { titillium: 'web' })` o `{ titillium: 'pro' }` per il secondo parametro. Retro-compatibile anche la versione senza il secondo parametro che carica "web" come predefinito. 

### Plugin JavaScript rimossi

- **Toast**: il plugin `Toast` non è più incluso né esportato (`bootstrap.Toast`, `import { Toast } from 'bootstrap-italia'`). Gli stili del componente erano già stati rimossi. Per i messaggi a comparsa usa il componente [Notification]({{ site.baseurl }}/docs/componenti/notification/).
- **Offcanvas**: il plugin `Offcanvas` non è più incluso né esportato (`bootstrap.Offcanvas`, `import { Offcanvas } from 'bootstrap-italia'`) e non ha più types. Vedi [Stili rimossi](#stili-rimossi).

### Stili rimossi

- **Select personalizzata (bootstrap-select)**: non ci sono più gli stili di `.bootstrap-select-wrapper` e `.bootstrap-select`, con le regole collegate su `.btn-light`. Il plugin e il suo markup non facevano parte della libreria già dalla versione 2 e questi stili non erano documentati. Usa la [select]({{ site.baseurl }}/docs/form/select/) nativa o l'[autocompletamento]({{ site.baseurl }}/docs/form/autocompletamento/).
- **Taglie della select**: non ci sono più `.form-select-sm` e `.form-select-lg`, classi di Bootstrap mai documentate in Bootstrap Italia. Per un campo più piccolo o più grande usa `.form-control-sm` o `.form-control-lg`, vedi [Input]({{ site.baseurl }}/docs/form/input/#dimensioni).
- **Barre di avanzamento a strisce**: non ci sono più `.progress-bar-striped` e `.progress-bar-animated`, con l'animazione `progress-bar-stripes`. Venivano da Bootstrap e non erano documentate. Per un avanzamento senza valore usa la [barra indeterminata]({{ site.baseurl }}/docs/componenti/progress-indicators/#progresso-indeterminato).
- **Offcanvas**: non ci sono più gli stili di `.offcanvas` e delle classi collegate (`.offcanvas-start`, `-end`, `-top`, `-bottom`, `-header`, `-body`, `-title`, `-backdrop` e le varianti responsive `.offcanvas-sm`…`-xxl`), comprese le regole di `.offcanvas` dentro `.navbar-expand-*`. Il componente veniva da Bootstrap, non era documentato e non fa parte del Design system .italia. Per un pannello laterale usa la [modale laterale]({{ site.baseurl }}/docs/componenti/modale/#allineamento-a-sinistra) (`.modal-dialog-left` o `.modal-dialog-right` in `.modal.it-dialog-scrollable`) o, con Dev Kit Italia, `it-modal` con `position="left"` o `"right"`. Per il menu dell'header usa la [navbar]({{ site.baseurl }}/docs/menu-di-navigazione/header/) con il menu mobile.

### Dimensioni del testo `.fs-1`…`.fs-6`

Le classi `.fs-1`…`.fs-6` impostano solo la dimensione del carattere e la prendono dai token dei titoli: `.fs-N` vale `var(--bsi-heading-N-font-size)`, la stessa dimensione di `.hN`. Nella versione 2 seguivano la scala di Bootstrap e da `.fs-1` a `.fs-4` erano fluide sotto 1200px. Sotto 576px `.fs-1`…`.fs-4` diventano più grandi; da 576px tutte le classi sono un gradino più grandi.

| Classe | Versione 2, a 375px | Versione 2, da 1200px | Versione 3, sotto 576px | Versione 3, da 576px |
|---|---|---|---|---|
| `.fs-1` | circa 28px | 40px | 40px | 48px |
| `.fs-2` | circa 25px | 32px | 32px | 40px |
| `.fs-3` | circa 23px | 28px | 28px | 32px |
| `.fs-4` | circa 22px | 24px | 24px | 28px |
| `.fs-5` | 20px | 20px | 20px | 24px |
| `.fs-6` | 16px | 16px | 16px | 18px |

Interlinea, peso e margini restano quelli dell'elemento: se il testo deve avere anche l'aspetto di un titolo usa `.h1`…`.h6`. Controlla le pagine che usano `.fs-1`…`.fs-4` su schermi piccoli.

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

La versione 3 si carica con `@use` al posto di `@import`, deprecato in Dart Sass:

```scss
// ❌ Versione 2
@import "~bootstrap-italia/src/scss/bootstrap-italia.scss";

// ✅ Versione 3
@use "bootstrap-italia/src/scss/bootstrap-italia.scss";
```

Per l'import selettivo dei moduli vedi [Con SASS]({{ site.baseurl }}/docs/come-iniziare/installazione/#con-sass) nella pagina Installazione.

Le personalizzazioni passano dalle CSS custom properties, dichiarate dopo gli stili di Bootstrap Italia.

#### Variabili Sass di configurazione

Alcune variabili Sass decidono quali classi e media query vengono generate e non hanno un equivalente a runtime. Sono le uniche che si possono configurare, con `with`:

- breakpoint e griglia: `$grid-breakpoints`, `$container-max-widths`, `$grid-gutter-widths`, `$grid-columns`, `$grid-row-columns`, `$grid-gutter-width`;
- mappe da cui nascono le classi: `$spacer`, `$spacers`, `$utilities`;
- prefisso delle custom properties: `$prefix` (predefinito `bsi-`);
- opzioni: `$enable-grid-classes`, `$enable-cssgrid`, `$enable-container-classes`, `$enable-transitions`, `$enable-reduced-motion`, `$enable-smooth-scroll`, `$enable-button-pointers`, `$enable-negative-margins`, `$enable-important-utilities`.

```scss
@use "bootstrap-italia/src/scss/bootstrap-italia.scss" with (
  $grid-breakpoints: (xs: 0, sm: 576px, md: 768px, lg: 992px, xl: 1200px, xxl: 1600px),
  $container-max-widths: (sm: 540px, md: 720px, lg: 960px, xl: 1176px, xxl: 1520px),
  $enable-cssgrid: true
);
```

Queste variabili fanno parte dell'API pubblica della versione 3: un'eventuale rimozione passa da una deprecazione con avviso in compilazione e avviene solo in una versione major. Lo stesso vale per le chiavi delle mappe che generano classi. I valori predefiniti possono cambiare nelle versioni minor. Una mappa passata con `with` sostituisce quella predefinita, tranne `$utilities`, che si unisce a quella predefinita. Le altre variabili non sono configurabili: con `with` danno errore di compilazione. Colori, tipografia, spaziature e componenti si personalizzano con le CSS custom properties.

### Da variabili personalizzate a CSS custom properties

```scss
// ❌ Versione 2
$primary: #0066cc;
$font-size-base: 1rem;

// ✅ Versione 3
:root {
  --bsi-color-text-primary: #0066cc;
  --bsi-color-background-primary: #0066cc;
  --bsi-color-border-primary: #0066cc;
  --bsi-icon-primary: #0066cc;
  --bsi-body-font-size: 1rem;
}
```

In versione 2 il primario e le sue tonalità si calcolavano in Sass da `$primary-h`, `$primary-s` e `$primary-b`. In versione 3 ogni variante, compresi gli stati hover e active, è una custom property a sé, con il suo valore: vedi [Colori]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/).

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