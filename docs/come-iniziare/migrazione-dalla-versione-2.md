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

- **Design token**: colori, tipografia e spazi partono dai valori del Design system .italia, gli stessi di UI Kit Italia.
- **Variabili CSS**: personalizzi la libreria senza ricompilarla. Prendono il posto di quasi tutte le variabili Sass.
- **Form**: campi, select e toggle hanno un aspetto nuovo, coerente con UI Kit Italia v4.
- **Accessibilità**: menu su mobile, modale, form e rating funzionano meglio con tastiera e lettori di schermo.
- **Sass a moduli**: carichi la libreria con `@use` al posto di `@import` e configuri la build con `with`.
- **Titillium Sans Pro**: puoi usarlo al posto di Titillium Web, che resta il font predefinito.
- **CSS più leggero**: 27% in meno rispetto alla versione 2.

Per saperne di più, leggi [Novità della versione 3]({{ site.baseurl }}/docs/come-iniziare/novita-della-versione-3/).

## Da dove parti

- **Dalla versione 2**: segui questa guida dall'inizio.
- **Da una beta della versione 3**: diverse variabili che qui trovi con il prefisso `--bs-` nelle beta iniziavano con `--bsi-`, e sono state rimosse anche con quel nome. Sono `--bsi-gray-100`…`--bsi-gray-900`, `--bsi-primary`…`--bsi-900`, `--bsi-*-rgb` e quelle dell'icona e del focus dell'accordion, `--bsi-accordion-btn-…`. Anche `--bsi-border-radius` non c'è più: usa `--bsi-radius-smooth`. `--bsi-color-outline-focus` è deprecata: usa `--bsi-focus-outer-color`.
- **Da una versione precedente alla 2**: parti dalla [guida per la migrazione da 1 a 2]({{ site.baseurl }}/docs/come-iniziare/migrazione-dalla-versione-1/). Non tiene conto di tutte le breaking change arrivate durante la vita della versione 2: le trovi nella pagina delle [breaking change]({{ site.baseurl }}/docs/breaking-change/).

## I passi in breve

1. Aggiorna il pacchetto: `npm install bootstrap-italia@^3.0.0`.
2. Aggiorna l'HTML: classi rimosse e markup dei componenti. Vedi [HTML: classi e markup](#html-classi-e-markup).
3. Porta le tue personalizzazioni sulle variabili CSS. Vedi [Colori e variabili CSS](#colori-e-variabili-css).
4. Controlla i plugin e il caricamento dei font. Vedi [JavaScript e font](#javascript-e-font).
5. Se compili il Sass, passa da `@import` a `@use` e togli quello che non c'è più. Vedi [Solo se compili il Sass](#solo-se-compili-il-sass).
6. Controlla resa e accessibilità. Vedi [Verifica la migrazione](#verifica-la-migrazione).

<!-- ### Usa il tool di migrazione - Lint (desiderata)

```bash
# Tool per identificare classi obsolete (v2) nei tuoi file migrati
npm run bootstrap-italia-v3-migration-checker src/
``` -->

## HTML: classi e markup

### Markup dei componenti

Il markup di molti componenti è cambiato. Cosa modificare è scritto nella scheda di ogni componente, nel paragrafo "Breaking change".

[Vai alla lista dei componenti con il markup cambiato]({{ site.baseurl }}/docs/breaking-change/)

### Prefissi delle classi

- Classi Bootstrap standard: **nessun prefisso** (es. `.btn`, `.alert`)
- Classi specifiche Bootstrap Italia: prefisso **`it-*`** (es. `.it-header`, `.it-card`)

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
| `.list-group-item-primary` e le altre varianti di colore della list group | Rimosse, senza sostituto |
| `.link-info`, `.link-light`, `.link-dark`, `.link-black`, `.link-white`, `.link-100`…`.link-900` | Rimosse, senza sostituto |
| `.rating-list-light`, `.rating-list-100`…`.rating-list-900` | Rimosse, senza sostituto |
| `.border-light` | `.border`, che è già grigio chiaro. Per un altro colore `--bsi-border-color` sull'elemento |
| `.border-dark`, `.border-black` | `.border` con `--bsi-border-color` sull'elemento |
| `.icon-white`, `.icon-light` | `.icon-inverse` |
| `.icon-dark`, `.icon-black` | Rimosse, senza sostituto |
| `.border-info`, `.icon-info`, `.btn-info`, `.btn-outline-info`, `.alert-info`, `.chip-info` | Le stesse classi con `-secondary` |
| `.btn-white`, `.btn-light`, `.btn-dark`, `.btn-black` e le stesse con `.btn-outline-` | Rimosse, senza sostituto. Per gli sfondi scuri vedi [Buttons]({{ site.baseurl }}/docs/componenti/buttons/) |
| `.badge-outline-*` | Rimosse, senza sostituto. I colori sono `.badge-primary`, `.badge-secondary` e gli altri della scheda [Badge]({{ site.baseurl }}/docs/componenti/badge/) |
{: .table .table-matches .mb-4}

### Dimensioni del testo: da .fs-1 a .fs-6

Le classi `.fs-1`…`.fs-6` impostano solo la dimensione del carattere e la prendono dai token dei titoli: `.fs-N` vale `var(--bsi-heading-N-font-size)`, la stessa dimensione di `.hN`. Nella versione 2 seguivano la scala di Bootstrap e da `.fs-1` a `.fs-4` erano fluide sotto 1200px. Sotto 576px `.fs-1`…`.fs-4` diventano più grandi; da 576px tutte le classi sono un gradino più grandi.

| Classe | Versione 2, a 375px | Versione 2, da 1200px | Versione 3, sotto 576px | Versione 3, da 576px |
|---|---|---|---|---|
| `.fs-1` | circa 28px | 40px | 40px | 48px |
| `.fs-2` | circa 25px | 32px | 32px | 40px |
| `.fs-3` | circa 23px | 28px | 28px | 32px |
| `.fs-4` | circa 22px | 24px | 24px | 28px |
| `.fs-5` | 20px | 20px | 20px | 24px |
| `.fs-6` | 16px | 16px | 16px | 18px |
{: .table .table-sm .table-matches .mb-4}

Interlinea, peso e margini restano quelli dell'elemento: se il testo deve avere anche l'aspetto di un titolo usa `.h1`…`.h6`. Controlla le pagine che usano `.fs-1`…`.fs-4` su schermi piccoli.

### Altre classi rimosse

| Versione 2 | Versione 3 |
|---|---|
| `.card` e le altre classi della card deprecata nella versione 2 | [Card]({{ site.baseurl }}/docs/componenti/card/) con le classi `.it-card` |
| `.bootstrap-select-wrapper`, `.bootstrap-select` | [Select]({{ site.baseurl }}/docs/form/select/) nativa o [autocompletamento]({{ site.baseurl }}/docs/form/autocompletamento/) |
| `.form-select-sm`, `.form-select-lg` | `.form-control-sm`, `.form-control-lg`, vedi [Input]({{ site.baseurl }}/docs/form/input/#dimensioni) |
| `.valid-feedback`, `.invalid-feedback`, `.valid-tooltip`, `.invalid-tooltip` | `.form-feedback.text-success`, `.form-feedback.text-danger`, vedi [Validazione]({{ site.baseurl }}/docs/form/introduzione/#validazione) |
| `.form-range`, `.col-form-label`, `.col-form-label-sm`, `.col-form-label-lg` | Rimosse, senza sostituto |
| `.progress-bar-striped`, `.progress-bar-animated` | Per un avanzamento senza valore, [barra indeterminata]({{ site.baseurl }}/docs/componenti/progress-indicators/#progresso-indeterminato) |
| `.offcanvas` e le classi collegate | [Modale laterale]({{ site.baseurl }}/docs/componenti/modale/#allineamento-a-sinistra); per il menu dell'header, [navbar]({{ site.baseurl }}/docs/menu-di-navigazione/header/) con il menu mobile |
| `.border-1`…`.border-5` | `.border-double` (2px), `.border-thick` (4px), `.border-broad` (8px), vedi [Bordi]({{ site.baseurl }}/docs/organizzare-gli-spazi/bordi/#spessore) |
| `.rounded-1`…`.rounded-5` | `.rounded` (4px), `.rounded-pill`, `.rounded-circle` |
| `.display-2`…`.display-6` | `.display-1` o le classi dei titoli `.h1`…`.h6` |
| `.point-list-wrapper`, `.point-list` e le altre `.point-list-*` | Il markup della [Timeline]({{ site.baseurl }}/docs/componenti/timeline/), con i colori `.point-aside-*` |
| `.it-hero-card`, `.it-hero-bottom-overlapping` | Rimosse, senza sostituto |
| `.form-label`, `.form-switch`, `.form-check-reverse`, `.input-group-sm`, `.input-group-lg`, `.pagination-sm`, `.pagination-lg`, `.navbar-text`, `.navbar-toggler-icon`, `.dropdown-menu-dark` | Classi di Bootstrap mai documentate in Bootstrap Italia: rimosse, senza sostituto |
{: .table .table-matches .mb-4}

- **Select personalizzata (bootstrap-select)**: sono state rimosse anche le regole collegate su `.btn-light`. Il plugin e il suo markup non facevano parte della libreria già dalla versione 2 e questi stili non erano documentati.
- **Taglie della select e barre a strisce**: erano classi di Bootstrap, mai documentate in Bootstrap Italia. Con le barre è stata rimossa l'animazione `progress-bar-stripes`.
- **Validazione**: su `.valid-feedback` e `.invalid-feedback` resta solo un margine a sinistra.
- **Offcanvas**: le classi collegate sono `.offcanvas-start`, `-end`, `-top`, `-bottom`, `-header`, `-body`, `-title`, `-backdrop` e le varianti responsive `.offcanvas-sm`…`-xxl`, comprese le regole di `.offcanvas` dentro `.navbar-expand-*`. Il componente veniva da Bootstrap, non era documentato e non fa parte del Design system .italia. La modale laterale si scrive con `.modal-dialog-left` o `.modal-dialog-right` in `.modal.it-dialog-scrollable`.
- **Spessore dei bordi**: nella versione 2 le classi rimosse davano lo spessore del bordo di `.border` e delle classi dei lati. Quelle nuove seguono gli spessori di Design Tokens Italia.

## Colori e variabili CSS

Colori, tipografia, spazi e stati dei componenti si cambiano con le variabili CSS (CSS custom properties), non più con le variabili Sass. I valori predefiniti sono i [design token]({{ site.baseurl }}/docs/personalizzare-la-libreria/design-token/) del Design system .italia. Le variabili di ogni componente sono nella tabella Properties della sua scheda.

Dichiarale dopo gli stili di Bootstrap Italia:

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

Nella versione 2 il primario e le sue tonalità si calcolavano in Sass da `$primary-h`, `$primary-s` e `$primary-b`. Nella versione 3 ogni variante, compresi gli stati hover e active, è una variabile a sé con il suo valore: vedi [Colori]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/).

### Da variabili Sass a variabili CSS

| Versione 2 | Versione 3 |
|---|---|
| `$primary` | Una variabile per ogni uso: `--bsi-color-text-primary`, `--bsi-color-background-primary`, `--bsi-color-border-primary`, `--bsi-icon-primary` |
| `$secondary` | Una variabile per ogni uso: `--bsi-color-text-secondary`, `--bsi-color-background-secondary`, `--bsi-color-border-secondary`, `--bsi-icon-secondary` |
| `$white` | `--bsi-color-text-inverse` per il testo, `--bsi-color-background-inverse` per gli sfondi. Il valore è in `--bsi-color-white` |
| `$black` | Il valore è in `--bsi-color-black` |
| `$text-muted` | `--bsi-color-text-muted` |
| `$color-text-primary-hover` | `--bsi-color-link-hover` |
| `$font-size-base` | `--bsi-body-font-size` |
| `$font-sizes`, `$h1-font-size`…`$h6-font-size` | `--bsi-heading-1-font-size`…`--bsi-heading-6-font-size`; la scala completa è `--bsi-font-size-*` |
| `$small-font-size` | `--bsi-caption-font-size` per didascalie e testi di aiuto, `--bsi-label-font-size-s` per etichette piccole |
| `$font-family-sans-serif` | `--bsi-font-sans`; gli altri font sono `--bsi-font-serif` e `--bsi-font-mono` |
| `$headings-font-weight` | `--bsi-heading-font-weight` da h1 a h3, `--bsi-heading-font-weight-weak` da h4 a h6; la scala dei pesi è `--bsi-font-weight-*` |
| `$border-width` | `--bsi-border-base` per `.border` e le classi dei lati, `--bsi-border-width` per tabelle, list group, popover e `<hr>` |
| `$border-radius` | `--bsi-radius-smooth` (4px) |
| `$border-radius-sm`, `-lg`, `-xl`, `-2xl`, `-pill` | Senza un corrispondente diretto. Gli altri raggi sono `--bsi-radius-rounded` (40px) e `--bsi-radius-circle` (80px) |
| `$box-shadow-sm`, `$box-shadow`, `$box-shadow-lg` | `--bsi-elevation-low`, `--bsi-elevation-medium`, `--bsi-elevation-high` |
| `$focus-outline-color-in`, `$focus-outline-color-out`, `$focus-outline-color` | `--bsi-focus-inner-color` e `--bsi-focus-outer-color` per i colori, `--bsi-focus-inner-width` e `--bsi-focus-outer-width` per gli spessori dei due anelli |
| `$input-height` | `--bsi-form-control-height` |
{: .table .table-matches .mb-4}

Le variabili di componente si ridefiniscono sul selettore del componente. Su `:root` non hanno effetto:

| Versione 2 | Versione 3 | Dove |
|---|---|---|
| `$header-slim-bg-color` | `--bsi-header-slim-background` | `.it-header-slim-wrapper` |
| `$header-center-bg-color` | `--bsi-header-center-background` | `.it-header-center-wrapper` |
| `$card-link-color` | `--bsi-card-link-color` | `.it-card` |
| `$modal-backdrop-bg`, `$modal-backdrop-opacity` | `--bsi-backdrop-bg`, `--bsi-backdrop-opacity` | `.modal-backdrop`, `.navbar-backdrop` |
{: .table .table-matches .mb-4}

Se cambi i colori dell'anello di focus, mantieni tra i due anelli un contrasto di almeno 9:1: così almeno uno dei due resta visibile su qualunque sfondo ([tecnica WCAG C40](https://www.w3.org/WAI/WCAG22/Techniques/css/C40)).

### Variabili CSS rinominate o rimosse

Il prefisso passa da `--bs-` a `--bsi-`: le variabili con `--bs-` non esistono più. Cambiare solo il prefisso non sempre basta. Per i componenti controlla i nomi nella tabella Properties della scheda, per le altre variabili guarda qui:

| Versione 2 | Versione 3 |
|---|---|
| `--bs-primary`…`--bs-white`, `--bs-100`…`--bs-900` | I token `--bsi-color-text-*` e `--bsi-color-background-*`. Restano `--bsi-black` e `--bsi-white`, alias di `--bsi-color-black` e `--bsi-color-white` |
| `--bs-primary-rgb` e le altre `--bs-*-rgb` | Rimosse. Per un colore con trasparenza usa `color-mix()` con il token |
| `--bs-gray-100`…`--bs-gray-900` | I token `--bsi-color-*`, ad esempio `--bsi-color-background-muted` (il grigio 100), `--bsi-color-background-subtle` (300) e `--bsi-color-text-base` (900) |
| `--bs-border-radius` | `--bsi-radius-smooth` |
| `--bs-border-radius-sm`, `-lg`, `-xl`, `-2xl`, `-pill` | Rimosse, senza sostituto |
| `--bs-border-color-translucent` | Per il bordo e la freccia del popover `--bsi-popover-border-color`, su `.popover`. La modale non ha più bordo |
| `--bs-modal-box-shadow`, `--bs-progress-box-shadow`, `--bs-dropdown-inner-border-radius` | Rimosse: non le applicava nessuna regola |
| `--bs-accordion-btn-icon`, `--bs-accordion-btn-active-icon`, `--bs-accordion-btn-icon-transform`, `--bs-accordion-btn-icon-transition` | Rimosse. L'icona segue il colore del testo del pulsante: `--bsi-accordion-btn-color` e `--bsi-accordion-active-color`, su `.accordion` |
| `--bs-accordion-btn-focus-border-color`, `--bs-accordion-btn-focus-box-shadow` | Rimosse. Il focus usa l'anello `--bsi-focus-*` |
{: .table .table-matches .mb-4}

## JavaScript e font

### Plugin JavaScript rimossi

| Versione 2 | Versione 3 |
|---|---|
| `bootstrap.Toast`, `import { Toast } from 'bootstrap-italia'` | Per i messaggi a comparsa, [Notification]({{ site.baseurl }}/docs/componenti/notification/) |
| `bootstrap.Offcanvas`, `import { Offcanvas } from 'bootstrap-italia'` | [Modale laterale]({{ site.baseurl }}/docs/componenti/modale/#allineamento-a-sinistra) o navbar, vedi [Altre classi rimosse](#altre-classi-rimosse) |
{: .table .table-matches .mb-4}

I due plugin non sono più inclusi né esportati, e `Offcanvas` non ha più types. Gli stili di `Toast` erano già stati rimossi.

### Caricamento dei font

| Versione 2 | Versione 3 |
|---|---|
| `loadFonts('/fonts')` | Per Titillium Web `loadFonts('/fonts', { titillium: 'web' })`, per Titillium Sans Pro `loadFonts('/fonts', { titillium: 'sans-pro' })` |
{: .table .table-matches .mb-4}

La chiamata della versione 2, senza il secondo parametro, funziona ancora e carica Titillium Web. Le altre opzioni sono nella scheda [Font]({{ site.baseurl }}/docs/come-iniziare/font/).

## Solo se compili il Sass

Se usi il CSS già compilato puoi saltare questa sezione.

### Da @import a @use

La versione 3 si carica con `@use` al posto di `@import`, deprecato in Dart Sass:

```scss
// ❌ Versione 2
@import "~bootstrap-italia/src/scss/bootstrap-italia.scss";

// ✅ Versione 3
@use "bootstrap-italia/src/scss/bootstrap-italia.scss";
```

Per caricare solo alcuni moduli vedi [Con SASS]({{ site.baseurl }}/docs/come-iniziare/installazione/#con-sass) nella pagina Installazione.

### Variabili Sass di configurazione

Con `@use … with (…)` configuri solo le variabili che decidono quali classi e media query vengono generate, come breakpoint e griglia: [l'elenco è nella pagina Installazione]({{ site.baseurl }}/docs/come-iniziare/installazione/#variabili-sass-di-configurazione). Tutte le altre con `with` danno errore di compilazione, con `@import` restano senza effetto.

### Variabili Sass rimosse

Le variabili che cambiavano colori, tipografia, spazi e componenti non sono più in `base/_variables.scss` e `base/_config.scss`. Per le più usate c'è una variabile CSS: vedi [Da variabili Sass a variabili CSS](#da-variabili-sass-a-variabili-css). Queste invece non ne hanno una corrispondente:

| Versione 2 | Versione 3 |
|---|---|
| `$theme-colors`, `$colors`, `$grays` e le variabili che servivano solo a loro, come `$info`, `$warning`, `$light`, `$dark`, `$indigo`, `$teal`, `$gray-100`…`$gray-700` | Non generano più classi. I colori si cambiano con le variabili CSS, vedi [Colori]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/) |
| `$border-widths` | Le classi `.border-double`, `.border-thick` e `.border-broad`, vedi [Bordi]({{ site.baseurl }}/docs/organizzare-gli-spazi/bordi/#spessore) |
| `$form-validation-states`, `$form-feedback-*`, `$success`, `$danger`, `$red`, `$green`, `$red-accessible`, `$green-accessible` | Rimosse con le classi di validazione di Bootstrap, vedi [Validazione]({{ site.baseurl }}/docs/form/introduzione/#validazione) |
| `$breadcrumb-divider`, `$breadcrumb-divider-flipped` | Il separatore si scrive nel markup, vedi [Breadcrumbs]({{ site.baseurl }}/docs/menu-di-navigazione/breadcrumbs/) |
| `$offcanvas-transition-duration`, `$offcanvas-color`, `$offcanvas-backdrop-bg`, `$offcanvas-backdrop-opacity`, `$zindex-offcanvas-backdrop`, `$modal-content-color` | Rimosse con il componente Offcanvas |
| `$position-values`, `$aspect-ratios`, `$escaped-characters`, `$font-weight-lighter`…`$font-weight-bolder`, `$line-height-base`, `-sm`, `-lg` | Non si configurano più. Le classi che generavano restano uguali |
{: .table .table-matches .mb-4}

Le classi `.fw-light`, `.fw-normal`, `.fw-semibold`, `.fw-bold` e `.lh-base` ora leggono i token: `--bsi-font-weight-thin`, `-base`, `-solid`, `-strong` e `--bsi-body-leading`.

### Mixin e funzioni rimossi

| Versione 2 | Versione 3 |
|---|---|
| Mixin dei raggi: `border-radius`, `border-top-radius`, `border-end-radius`, `border-bottom-radius`, `border-start-radius`, `border-top-start-radius`, `border-top-end-radius`, `border-bottom-end-radius`, `border-bottom-start-radius` | Le proprietà `border-*-radius` con le variabili `--bsi-radius-*` |
| RFS (Responsive Font Size): i mixin `rfs`, `font-size`, `padding`, `margin` e le varianti per lato, le funzioni `rfs-value` e `rfs-fluid-value`, le variabili `$rfs-*`, l'opzione `rfs` di `$utilities` | La proprietà scritta direttamente; per una dimensione fluida `clamp()` |
| Mixin dei componenti: `alert-variant`, `button-variant`, `button-outline-variant`, `button-size`, `pagination-size`, `table-variant`, `list-group-item-variant`, `form-validation-state`, `form-validation-state-selector`, `caret`, `caret-down`, `caret-up`, `caret-end`, `caret-start` | Rimossi, senza sostituto |
| Mixin di sfumature e ombre: `gradient-bg`, `gradient-x`, `gradient-y`, `gradient-directional`, `gradient-x-three-colors`, `gradient-y-three-colors`, `gradient-radial`, `gradient-striped`, `box-shadow` | Rimossi, senza sostituto |
| Altri mixin: `color-scheme`, `resizable`, `text-emphasis-variant`, `deprecate` | Rimossi, senza sostituto |
| Funzioni dei colori: `color-hover`, `hsb-with-brightness-modifier`, `color-contrast`, `contrast-ratio`, `luminance`, `opaque`, `tint-color`, `shade-color`, `shift-color`, `to-rgb`, `rgba-css-var`, `url-friendly-color` | Rimosse, senza sostituto |
| Altre funzioni: `map-get-multiple`, `map-merge-multiple`, `varify`, `valid-radius`, `add`, `subtract` | Rimosse, senza sostituto |
{: .table .table-matches .mb-4}

Restano i mixin documentati in [Organizzare gli spazi]({{ site.baseurl }}/docs/organizzare-gli-spazi/introduzione/) e [Display]({{ site.baseurl }}/docs/organizzare-gli-spazi/display/): `media-breakpoint-only`, `media-breakpoint-between`, `visually-hidden-focusable`.

### File rimossi

Alcuni file Sass della versione 2 non ci sono più nella versione 3. Se il tuo progetto ne importava uno singolarmente, per esempio con `@import 'bootstrap-italia/src/scss/forms/form-range';`, togli l'import. Per caricare i moduli della versione 3 vedi [Con SASS]({{ site.baseurl }}/docs/come-iniziare/installazione/#con-sass).

| Versione 2 | Versione 3 |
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
| `components/_offcanvas.scss` | Componente rimosso: usa la [modale laterale]({{ site.baseurl }}/docs/componenti/modale/#allineamento-a-sinistra) |
| `components/_toasts.scss` | Componente rimosso: usa [Notification]({{ site.baseurl }}/docs/componenti/notification/) |
| `components/_pager.scss`, `forms/_labels.scss`, `forms/_form-range.scss`, `forms/_floating-labels.scss` | Nessun file corrispondente |
| `base/mixins/_alert.scss`, `_border-radius.scss`, `_box-shadow.scss`, `_buttons.scss`, `_caret.scss`, `_color-scheme.scss`, `_deprecate.scss`, `_forms.scss`, `_list-group.scss`, `_pagination.scss`, `_resize.scss`, `_table-variants.scss`, `_text-emphasis.scss`, `_gradients.scss` | Rimossi, vedi [Mixin e funzioni rimossi](#mixin-e-funzioni-rimossi) |
| `base/vendor/_rfs.scss` | Rimosso, vedi [Mixin e funzioni rimossi](#mixin-e-funzioni-rimossi) |
| `utilities/colors.scss`, `base/helpers/_color-bg.scss` | Classi rimosse, vedi [Classi di utility dei colori](#classi-di-utility-dei-colori) |
{: .table .table-matches .mb-4}

## Browser supportati

I browser supportati sono quelli di [browserslist-config-design-italia](https://github.com/italia/browserslist-config-design-italia), la configurazione di Browserslist condivisa dai progetti del Design system .italia.

[Guarda la lista aggiornata su browsersl.ist](https://browsersl.ist/#q=defaults%2C+%3E+1%25+in+IT)

## Verifica la migrazione

1. Verifica la resa e la funzionalità di tutti i componenti sui [browser supportati](#browser-supportati) e a diverse risoluzioni, fattori di ingrandimento e uso con tastiera e lettori di schermo.
2. Verifica l'accessibilità tecnica per la conformità alle WCAG 2.2 seguendo ad esempio le indicazioni dettagliate del *Workflow per migliorare lo sviluppo dei componenti di .italia* disponibile dalla scheda [fondamento accessibilità](https://designers.italia.it/design-system/fondamenti/accessibilita/).
3. Controlla le performance del bundle aggiornato.

## Serve aiuto?

Se incontri problemi di migrazione o vuoi suggerire un miglioramento, [apri una segnalazione sul repository](https://github.com/italia/bootstrap-italia/issues).
