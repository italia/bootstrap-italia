---
layout: docs
title: Breadcrumbs
description: Indica la posizione della pagina corrente all'interno di una gerarchia di navigazione.
group: menu-di-navigazione
toc: true
---

Le breadcrumbs (in italiano: briciole di pane) mostrano la pagina corrente e danno la possibilità di risalire nella gerarchia delle pagine attraverso dei comodi link ai livelli superiori.

Nelle breadcrumbs c'è la possibilità di scegliere il carattere da usare come separatore inserendolo all'interno del tag `<span class="separator">`.

Il contenitore è un elemento `<nav>` con classe `.breadcrumb-container`, che racchiude la lista `.breadcrumb`. La classe non aggiunge stili: serve a identificare il contenitore.

{% capture callout %}

#### Accessibilità

Dato che le breadcrumb sono uno strumento di navigazione del sito, è buona idea aggiungere un'etichetta significativa come `aria-label="Percorso di navigazione"` per descrivere il tipo di navigazione fornito nell'elemento `<nav>`, nonché applicare `aria-current="page"` all'ultimo elemento del set per indicare che rappresenta la pagina corrente. Per ottimizzare l'esperienza con i lettori di schermo, è consigliabile applicare `aria-hidden="true"` ai separatori delle breadcrumb, in quanto sono elementi visivi che non aggiungono informazioni utili alla navigazione.

Per maggiori informazioni, guarda le [linee guida WAI-ARIA per la creazione di breadcrumb](https://www.w3.org/TR/wai-aria-practices/#breadcrumb).

{% endcapture %}{% include callout.html content=callout type="accessibility" %}

{% comment %}Example name: Base{% endcomment %}
{% capture example %}
<nav class="breadcrumb-container" aria-label="Percorso di navigazione">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="#">Home</a><span class="separator" aria-hidden="true">/</span></li>
    <li class="breadcrumb-item"><a href="#">Sottosezione</a><span class="separator" aria-hidden="true">/</span></li>
    <li class="breadcrumb-item active" aria-current="page">Nome pagina</li>
  </ol>
</nav>

 <nav class="breadcrumb-container" aria-label="Percorso di navigazione">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="#">Home</a><span class="separator" aria-hidden="true">&gt;</span></li>
    <li class="breadcrumb-item"><a href="#">Sottosezione</a><span class="separator" aria-hidden="true">&gt;</span></li>
    <li class="breadcrumb-item active" aria-current="page">Nome pagina</li>
  </ol>
</nav>
{% endcapture %}{% include example.html content=example %}

### Con icona

Per aggiungere un icona all'elemento breadcrumb è sufficiente inserire l'SVG corrispondente prima del tag `<a>` con la classe dell'icona che si intende visualizzare.

{% comment %}Example name: Con icona{% endcomment %}
{% capture example %}
<nav class="breadcrumb-container" aria-label="Percorso di navigazione">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><svg class="icon icon-sm icon-secondary align-top me-1" aria-hidden="true"><use href="{{ site.baseurl }}/dist/svg/sprites.svg#it-link"></use></svg><a href="#">Home</a><span class="separator" aria-hidden="true">/</span></li>
    <li class="breadcrumb-item"><svg class="icon icon-sm icon-secondary align-top me-1" aria-hidden="true"><use href="{{ site.baseurl }}/dist/svg/sprites.svg#it-link"></use></svg><a href="#">Sottosezione</a><span class="separator" aria-hidden="true">/</span></li>
    <li class="breadcrumb-item active" aria-current="page"><svg class="icon icon-sm icon-secondary align-top me-1" aria-hidden="true"><use href="{{ site.baseurl }}/dist/svg/sprites.svg#it-link"></use></svg>Nome pagina</li>
  </ol>
</nav>
{% endcapture %}{% include example.html content=example %}

### Su sfondo scuro

Per la versione su sfondo scuro delle breadcrumbs è sufficiente aggiungere al tag `<ol class="breadcrumb">` la classe `.dark`. Il colore del testo e del separatore cambieranno automaticamente in base al tema scuro, mentre il colore delle icone dovrà essere impostato manualmente con la classe `.icon-inverse` per renderle visibili su sfondo scuro.

Quando la versione su sfondo scuro viene utilizzata su un fondo di colore differente aggiungere la classe di spaziatura `px-3` al `<ol class="breadcrumb dark">` per creare un padding laterale.

{% comment %}Example name: Con sfondo scuro{% endcomment %}
{% capture example %}
<nav class="breadcrumb-container" aria-label="Percorso di navigazione">
  <ol class="breadcrumb dark px-3">
    <li class="breadcrumb-item"><a href="#">Home</a><span class="separator" aria-hidden="true">/</span></li>
    <li class="breadcrumb-item"><a href="#">Sottosezione</a><span class="separator" aria-hidden="true">/</span></li>
    <li class="breadcrumb-item active" aria-current="page">Nome pagina</li>
  </ol>
</nav>

<hr>
<nav class="breadcrumb-container" aria-label="Percorso di navigazione">
  <ol class="breadcrumb dark px-3">
    <li class="breadcrumb-item"><svg class="icon icon-sm icon-inverse align-top me-1" aria-hidden="true"><use href="{{ site.baseurl }}/dist/svg/sprites.svg#it-link"></use></svg><a href="#">Home</a><span class="separator" aria-hidden="true">/</span></li>
    <li class="breadcrumb-item"><svg class="icon icon-sm icon-inverse align-top me-1" aria-hidden="true"><use href="{{ site.baseurl }}/dist/svg/sprites.svg#it-link"></use></svg><a href="#">Sottosezione</a><span class="separator" aria-hidden="true">/</span></li>
    <li class="breadcrumb-item active" aria-current="page">Nome pagina</li>
  </ol>
</nav>
{% endcapture %}{% include example.html content=example %}

{% include properties.md properties=site.data.cprops.breadcrumb selector=".breadcrumb" %}

## Breaking change

{% capture callout %}
- Per la versione su sfondo scuro il colore delle icone dovrà essere impostato manualmente con la classe `.icon-inverse` per renderle visibili su sfondo scuro.
- Il separatore generato dal CSS non c'è più. In versione 2 compariva solo nelle `.breadcrumb` senza `.breadcrumb-container`, un markup non documentato da Bootstrap Italia. Con il markup documentato, che ha già `<span class="separator" aria-hidden="true">` in ogni voce, non cambia niente; altrimenti aggiungi lo span dopo il link di ogni voce tranne l'ultima, come negli esempi.
{% endcapture %}{% include callout.html content=callout version="3.0.0" type="danger" %}
