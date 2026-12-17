---
layout: docs
title: Bordi
description: Modifica lo stile di bordi e il loro arrotondamento.
group: organizzare-gli-spazi
toc: true
---

Aggiungi o rimuovi il bordo a un elemento. Puoi scegliere fra un bordo completo oppure un lato alla volta, secondo una
logica aggiuntiva o sottrattiva.

### Aggiuntivo

<div class="bd-example-border-utils">
{% comment %}Example name: Aggiuntivo{% endcomment %}
{% capture example %}
<span class="border"></span>
<span class="border-top"></span>
<span class="border-end"></span>
<span class="border-bottom"></span>
<span class="border-start"></span>
{% endcapture %}{% include example.html content=example %}
</div>

### Sottrattivo

<div class="bd-example-border-utils bd-example-border-utils-0">
{% comment %}Example name: Sottrattivo{% endcomment %}
{% capture example %}
<span class="border-0"></span>
<span class="border-top-0"></span>
<span class="border-end-0"></span>
<span class="border-bottom-0"></span>
<span class="border-start-0"></span>
{% endcapture %}{% include example.html content=example %}
</div>

### Spessore

Le classi dei bordi usano lo spessore del token `--bsi-border-base` (1px). Per un bordo più spesso aggiungi una di queste classi a `.border` o a una classe dei lati:

- `.border-double`: 2px, il token `--bsi-border-double`;
- `.border-thick`: 4px, il token `--bsi-border-thick`;
- `.border-broad`: 8px, il token `--bsi-border-broad`.

<div class="bd-example-border-utils">
{% comment %}Example name: Spessore{% endcomment %}
{% capture example %}
<span class="border"></span>
<span class="border border-double"></span>
<span class="border border-thick"></span>
<span class="border border-broad"></span>
<span class="border-start border-thick"></span>
{% endcapture %}{% include example.html content=example %}
</div>

Per un altro spessore imposta `--bsi-border-base` sull'elemento, con una classe tua o con l'attributo `style`. Una regola `border-width` non basta, perché le classi dei bordi usano `!important`.

```css
.border-3px {
  --bsi-border-base: 3px;
}
```

Lo spessore passa anche agli elementi contenuti: se dentro usi altre classi dei bordi, prendono lo stesso spessore.

## Colore dei bordi

Cambia il colore del bordo scegliendo dalla palette del tema utilizzato.

<div class="bd-example-border-utils">
{% comment %}Example name: Varianti di colore{% endcomment %}
{% capture example %}
{% for color in site.data.theme-colors %}
<span class="border border-{{ color.name }}"></span>{% endfor %}
<span class="border border-white"></span>
{% endcapture %}{% include example.html content=example %}
</div>

### Opacità

Le classi `.border-opacity-*` regolano l'opacità del colore del bordo: `.border-opacity-10`, `.border-opacity-25`, `.border-opacity-50`, `.border-opacity-75` e `.border-opacity-100`. Vanno usate insieme a una classe di colore del bordo, ad esempio `.border-primary`.

<div class="bd-example-border-utils">
{% comment %}Example name: Opacità{% endcomment %}
{% capture example %}
<span class="border border-primary"></span>
<span class="border border-primary border-opacity-75"></span>
<span class="border border-primary border-opacity-50"></span>
<span class="border border-primary border-opacity-25"></span>
<span class="border border-primary border-opacity-10"></span>
{% endcapture %}{% include example.html content=example %}
</div>

## Bordi arrotondati

Classi per arrotondare facilmente gli angoli di un elemento.

{% comment %}Example name: Arrotondati{% endcomment %}
{% capture example %}
  <img src="https://placehold.co/75x75/ebebeb/808080/?text=Immagine" class="rounded" alt="Esempio di immagine arrotondata">
  <img src="https://placehold.co/75x75/ebebeb/808080/?text=Immagine" class="rounded-top" alt="Esempio di immagine arrotondata in alto">
  <img src="https://placehold.co/75x75/ebebeb/808080/?text=Immagine" class="rounded-end" alt="Esempio di immagine arrotondata a destra">
  <img src="https://placehold.co/75x75/ebebeb/808080/?text=Immagine" class="rounded-bottom" alt="Esempio di immagine arrotondata in basso">
  <img src="https://placehold.co/75x75/ebebeb/808080/?text=Immagine" class="rounded-start" alt="Esempio di immagine arrotondata a sinistra">
  <img src="https://placehold.co/75x75/ebebeb/808080/?text=Immagine" class="rounded-circle" alt="Esempio di immagine arrotondata a cerchio">
  <img src="https://placehold.co/75x75/ebebeb/808080/?text=Immagine" class="rounded-0" alt="Esempio di immagine non arrotondata (sovrascrive l'eventuale arrotondamento applicato precedentemente)">
  <img src="https://placehold.co/150x75/ebebeb/808080/?text=Immagine" class="rounded-pill" alt="Esempio di immagine arrotondata a pillola">
{% endcapture %}{% include example.html content=example %}

## Breaking change

{% capture callout %}
Le custom properties `--bsi-border-radius`, `--bsi-border-radius-sm`, `-lg`, `-xl`, `-2xl` e `-pill` sono state rimosse: i raggi dei bordi usano i token `--bsi-radius-smooth`, `--bsi-radius-rounded` e `--bsi-radius-circle`. Al posto di `--bsi-border-radius` usa `--bsi-radius-smooth`. Le classi `.rounded-top`, `.rounded-end`, `.rounded-bottom` e `.rounded-start`, così come popover, cookiebar e transfer, leggono ora `--bsi-radius-smooth`.

Le classi `.border-1`…`.border-5` sono state rimosse. Per lo spessore usa `.border-double`, `.border-thick` o `.border-broad`, vedi [Spessore](#spessore).
{% endcapture %}{% include callout-breaking.html version="3.0.0" content=callout type="danger" %}
