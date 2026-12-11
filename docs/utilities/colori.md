---
layout: docs
group: utilites
toc: true

title: Colori
description: Una serie di classi di utilità per applicare colori a testi e sfondi.
---

{% include callout-warning-color-assistive-technologies.md %}

Le classi di utilità `.text-*` e `.bg-*` leggono le **CSS custom properties** semantiche con prefisso `--bsi-`, le stesse che governano i colori di tutti i componenti. Se sovrascrivi un token su `:root`, le classi cambiano insieme ai componenti.

Le variabili CSS sono definite su `:root` e derivano dal pacchetto [`design-tokens-italia`](https://github.com/italia/design-tokens-italia), che contiene i valori in formato JSON, CSS e SCSS per i design token del Design System Italia.

Per informazioni su come personalizzare i colori del tema sovrascrivendo le variabili CSS — senza ricompilare i sorgenti SCSS — consulta la pagina [Personalizzazione dei colori]({{ site.baseurl }}/docs/personalizzare-la-libreria/colori/).

| Suffisso | `.text-*` | `.bg-*` |
|---|---|---|
| `primary` | `--bsi-color-text-primary` | `--bsi-color-background-primary` |
| `secondary` | `--bsi-color-text-secondary` | `--bsi-color-background-secondary` |
| `success` | `--bsi-color-text-success` | `--bsi-color-background-success` |
| `info` | `--bsi-color-text-secondary` | `--bsi-color-background-secondary` |
| `warning` | `--bsi-color-text-warning` | `--bsi-color-background-warning` |
| `danger` | `--bsi-color-text-danger` | `--bsi-color-background-danger` |
| `light` | — | `--bsi-color-background-muted` |
| `dark` | `--bsi-color-background-emphasis` | `--bsi-color-background-emphasis` |
| `black` | `--bsi-color-black` | `--bsi-color-black` |
| `white` | `--bsi-color-text-inverse` | `--bsi-color-background-inverse` |
| `muted` | `--bsi-color-text-muted` | — |
| `body` | `--bsi-color-text-base` | — |
{: .table .mb-4}

Per un colore con trasparenza usa `color-mix()` con il token, ad esempio `background-color: color-mix(in srgb, var(--bsi-color-background-primary) 50%, transparent);`.

## Colore del testo

{% comment %}Example name: Testo{% endcomment %}
{% capture example %}
{% for color in site.data.theme-colors %}
<p class="p-3 mb-2 text-{{ color.name }}">.text-{{ color.name }}</p>{% endfor %}

<p class="p-3 mb-2 text-dark">.text-dark</p>

<p class="p-3 mb-2 text-black">.text-black</p>

<p class="p-3 mb-2 text-muted">.text-muted</p>

<p class="p-3 mb-2 text-body">.text-body</p>

<p class="p-3 mb-2 text-white bg-dark">.text-white</p>
{% endcapture %}{% include example.html content=example %}

## Colore di sfondo

Allo stesso modo di quanto avviene per il testo, le classi `bg-*` permettono di colorare lo sfondo di un elemento; le classi per gli sfondi **non hanno alcun impatto sulla proprietà `color`**, per cui in alcuni casi sarà necessario affiancarle alle classi `.text-*`.

{% comment %}Example name: Sfondo{% endcomment %}
{% capture example %}
{% for color in site.data.theme-colors %}

<div class="p-3 mb-2 bg-{{ color.name }} text-white">.bg-{{ color.name }}</div>{% endfor %}

<div class="p-3 mb-2 bg-light text-dark">.bg-light</div>

<div class="p-3 mb-2 bg-dark text-white">.bg-dark</div>

<div class="p-3 mb-2 bg-black text-white">.bg-black</div>

<div class="p-3 mb-2 bg-white text-dark">.bg-white</div>
{% endcapture %}{% include example.html content=example %}

### Colore di sfondo con gradiente

La classe `.bg-gradient` aggiunge al colore di sfondo un gradiente leggero, dal bianco semitrasparente in alto al trasparente in basso. Nel tuo CSS puoi usare lo stesso gradiente con `background-image: var(--bsi-gradient);`.

{% comment %}Example name: Sfondo con gradiente{% endcomment %}
{% capture example %}
<div class="p-3 mb-2 bg-primary bg-gradient text-white">.bg-primary.bg-gradient</div>

<div class="p-3 mb-2 bg-secondary bg-gradient text-white">.bg-secondary.bg-gradient</div>

<div class="p-3 mb-2 bg-dark bg-gradient text-white">.bg-dark.bg-gradient</div>
{% endcapture %}{% include example.html content=example %}

## Breaking change

{% capture callout %}
Le classi `.text-*` e `.bg-*` leggono i token `--bsi-color-*` invece dei valori Sass di `$theme-colors`. `.text-info` e `.bg-info` sono alias di `secondary`. Sono state rimosse le classi senza un token: `.text-light`, `.text-100`…`.text-900`, `.bg-100`…`.bg-900`, `.bg-body`, `.text-black-50`, `.text-white-50`, `.text-opacity-*`, `.bg-opacity-*` e `.text-bg-*`. `.bg-light` ora è il grigio di `--bsi-color-background-muted`. Sostituti nella [guida alla migrazione]({{ site.baseurl }}/docs/come-iniziare/migrazione-dalla-versione-2/#classi-di-utility-dei-colori).
{% endcapture %}{% include callout-breaking.html content=callout version="3.0.0" type="danger" %}
