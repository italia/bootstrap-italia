---
layout: docs
title: Novità della versione 3
description: Cosa cambia in Bootstrap Italia 3 rispetto alla versione 2, e perché conviene aggiornare.
group: come-iniziare
toc: true
---

Bootstrap Italia 3 porta nel codice i design token e i componenti aggiornati del [Design system .italia](https://designers.italia.it/design-system/). Questa pagina ti dice cosa trovi di nuovo rispetto alla versione 2. Per aggiornare un progetto segui la [guida alla migrazione]({{ site.baseurl }}/docs/come-iniziare/migrazione-dalla-versione-2/).

## Design token

I valori predefiniti di colori, tipografia, spazi, ombre e raggi sono i [design token]({{ site.baseurl }}/docs/personalizzare-la-libreria/design-token/) del Design system .italia, gli stessi di UI Kit Italia. Progetto grafico e codice partono così dagli stessi valori.

- Le variabili CSS globali hanno lo stesso nome dei token: `it-color-text-primary` nei token è `--bsi-color-text-primary` nella libreria.
- Le classi `.text-*` e `.bg-*` leggono gli stessi token dei componenti: se ne cambi uno, cambiano insieme.

## Variabili CSS

Nella versione 2 per cambiare un colore ridefinivi una variabile Sass e ricompilavi la libreria. Ora ridefinisci una variabile CSS nel tuo foglio di stile, anche se usi i file già compilati:

```css
/* Una variabile globale: cambia il testo primario in tutta la libreria */
:root {
  --bsi-color-text-primary: #005C2B;
}

/* Una variabile di componente: vale solo per gli alert */
.alert {
  --bsi-alert-border-size: 1rem;
}
```

Le variabili sono quasi 800: 225 globali, le altre dei singoli componenti. Le trovi in [Variabili CSS]({{ site.baseurl }}/docs/personalizzare-la-libreria/variabili-css/) e nella tabella Properties di ogni scheda.

## Form

Campi, select e toggle hanno un aspetto nuovo, coerente con UI Kit Italia v4.

- L'etichetta sta sempre sopra il campo: non parte più dentro e non si sposta durante la scrittura.
- Campi e select hanno il bordo su tutti i lati, gli angoli arrotondati e la stessa altezza, che cambi con una sola variabile.
- Gli stili di validazione funzionano anche senza JustValidate e si vedono anche su checkbox e radio.

[Vai alla sezione dedicata ai form]({{ site.baseurl }}/docs/form/introduzione/)

## Accessibilità

Menu su mobile, modale, form e rating funzionano meglio con tastiera e lettori di schermo. Toggle e chip hanno più contrasto con lo sfondo.

- **[Menu su mobile]({{ site.baseurl }}/docs/menu-di-navigazione/header/#menu-su-mobile) e [modale]({{ site.baseurl }}/docs/componenti/modale/)**: quando sono aperti il resto della pagina è isolato e il tasto Tab resta nel pannello. Il menu raccoglie in un solo posto logo, voci di navigazione, link accessori e social.
- **[Checkbox]({{ site.baseurl }}/docs/form/checkbox/), [radio]({{ site.baseurl }}/docs/form/radio-button/) e [toggle]({{ site.baseurl }}/docs/form/toggles/)**: il riquadro con cui i lettori di schermo li evidenziano coincide con il controllo che si vede.
- **[Rating]({{ site.baseurl }}/docs/componenti/rating/)**: le stelle vuote sono a contorno, quindi non si distinguono solo dal colore. Da tastiera si va da 1 a 5, nell'ordine in cui le vedi.

## Sass a moduli

La libreria si carica con `@use` al posto di `@import`, che Dart Sass ha deprecato e toglierà nella versione 3. Se compili il Sass, con `with` configuri la build nello stesso punto in cui carichi la libreria:

```scss
@use "bootstrap-italia/src/scss/bootstrap-italia.scss" with (
  $enable-cssgrid: true,
  $enable-negative-margins: true
);
```

- Le variabili che puoi configurare sono 19: breakpoint, griglia, spaziature, prefisso delle variabili CSS e classi da generare. Le trovi in [Variabili Sass di configurazione]({{ site.baseurl }}/docs/come-iniziare/migrazione-dalla-versione-2/#variabili-sass-di-configurazione).
- Se passi una variabile che non c'è più, la compilazione si ferma con un errore. Con `@import` restava senza effetto e non te ne accorgevi.
- Il codice di Bootstrap Italia non dà più avvisi di deprecazione. Quelli che vedi ancora vengono da video.js, la libreria del video player.

## Titillium Sans Pro

Titillium Web resta il font predefinito. Al suo posto puoi usare [Titillium Sans Pro]({{ site.baseurl }}/docs/come-iniziare/font/#titillium-il-font-principale), la sua evoluzione, che copre più lingue e ha spaziature e forme dei caratteri più curate.

Con `loadFonts()` ora scegli quali famiglie caricare. La chiamata della versione 2 continua a funzionare.

## CSS più leggero

| Misura | Versione 2 | Versione 3 | Differenza |
|---|---|---|---|
| CSS minificato | 612 KB | 449 KB | −27% |
| CSS compresso con gzip | 91 KB | 69 KB | −24% |
| Dichiarazioni `!important` | 2.320 | 1.410 | −39% |
{: .table .mb-4}

Il peso del JavaScript resta simile.

## Prima di aggiornare

- **Il markup cambia.** Molti componenti chiedono di aggiornare l'HTML: controlla la [lista dei componenti]({{ site.baseurl }}/docs/breaking-change/).
- **Il colore primario si imposta in più punti.** Nella versione 2 cambiavi il primario e le sfumature si calcolavano in compilazione. Ora ogni variante ha la sua variabile e va indicata, vedi [Cambiare il colore primario]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/#cambiare-il-colore-primario).
- **Alcune parti non ci sono più**: la card della versione 2 già deprecata, Toast, Offcanvas e gli stili di bootstrap-select. I sostituti sono nella guida.

Bootstrap Italia non include più tutte le funzioni di Bootstrap così come sono: leggi [Il rapporto con Bootstrap]({{ site.baseurl }}/#il-rapporto-con-bootstrap).

[Vai alla guida alla migrazione dalla versione 2]({{ site.baseurl }}/docs/come-iniziare/migrazione-dalla-versione-2/)
