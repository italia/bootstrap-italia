---
layout: docs
title: Badge
description: Documentazione ed esempi del componente badge, utile per piccoli contatori ed etichette.
group: componenti
toc: true
---

## Variazioni contestuali

La dimensione e il carattere di ogni badge si adattano automaticamente a quelli dell'elemento che lo contiene.

{% comment %}Example name: Base{% endcomment %}
{% capture example %}
<div class="h1">Titolo di esempio h1<span class="badge badge-secondary">New</span></div>
<div class="h2">Titolo di esempio h2<span class="badge badge-secondary">New</span></div>
<div class="h3">Titolo di esempio h3<span class="badge badge-secondary">New</span></div>
<div class="h4">Titolo di esempio h4<span class="badge badge-secondary">New</span></div>
<div class="h5">Titolo di esempio h5<span class="badge badge-secondary">New</span></div>
<div class="h6">Titolo di esempio h6<span class="badge badge-secondary">New</span></div>
{% endcapture %}{% include example.html content=example %}

I badge possono essere utilizzati come contatori all'interno di link o pulsanti. Per questi casi, si consiglia di utilizzare la classe .badge-sm che riduce la spaziatura laterale interna.

{% comment %}Example name: In pulsante{% endcomment %}
{% capture example %}
<button type="button" class="btn btn-primary">
Notifiche <span class="badge badge-sm badge-inverse">4</span>
</button>
{% endcapture %}{% include example.html content=example %}

{% capture callout %}

#### Accessibilità

A seconda di come i badge vengono utilizzati, questi potrebbero confondere gli utenti che usano un lettore di schermo e tecnologie assistive simili. Mentre lo stile dei badge fornisce un indizio visivo sul loro scopo, a questi utenti saranno semplicemente presentati come semplice contenuto. A seconda della situazione specifica, questi badge possono sembrare parole o numeri aggiuntivi casuali alla fine di una frase, un collegamento o un pulsante.

A meno che il contesto non sia chiaro (come con l'esempio "Notifiche", dove si capisce che il "4" è il numero di notifiche), considera l'eventualità di includere un testo aggiuntivo nascosto.

{% endcapture %}{% include callout.html content=callout type="accessibility" %}

{% comment %}Example name: In pulsante, per lettori di schermo{% endcomment %}
{% capture example %}
<button type="button" class="btn btn-primary">
Profilo <span class="badge badge-sm badge-inverse text-primary">9</span>
<span class="visually-hidden">Messaggi non letti</span>
</button>
{% endcapture %}{% include example.html content=example %}

## Variazioni colore

Aggiungi una delle seguenti classi per modificare l'aspetto di un badge.

{% comment %}Example name: Varianti di colore{% endcomment %}
{% capture example %}
{% for color in site.data.theme-colors %}
<span class="badge badge-{{ color.name }}">{{ color.name | capitalize }}</span>{% endfor %}
{% endcapture %}{% include example.html content=example %}

{% include callout-warning-color-assistive-technologies.md %}

Le varianti di colore corrispondono agli stessi status disponibili per il componente [alert]({{ site.baseurl }}/docs/componenti/alert).

## Badges arrotondati

Per rendere i badge arrotondati puoi usare la classe `.rounded-pill`.

{% comment %}Example name: Arrotondati{% endcomment %}
{% capture example %}
{% for color in site.data.theme-colors %}
<span class="badge rounded-pill badge-{{ color.name }}">{{ color.name | capitalize }}</span>{% endfor %}
{% endcapture %}{% include example.html content=example %}

## Link

Se hai bisogno di trasformare un badge in un link, aggiungi una delle classi contestuali .badge-* all'elemento <a>. In questo modo, il badge risponderà agli stati hover e focus.

{% comment %}Example name: Link{% endcomment %}
{% capture example %}
{% for color in site.data.theme-colors %}
<a href="#" class="badge badge-{{ color.name }}">{{ color.name | capitalize }}</a>{% endfor %}
{% endcapture %}{% include example.html content=example %}

{% include properties.md properties=site.data.cprops.badge selector=".badge" %}

## Breaking change

{% capture callout %}
- Le classi che controllano il colore diventano specifiche per il componente e hanno cambiato nome, ad esempio le classi `.bg-secondary` e `.bg-white` diventano `.badge-secondary` e `.badge-inverse`.
- Viene definita la classe `.badge-sm` per l'uso mirato all'intero di pulsanti.  
{% endcapture %}{% include callout-breaking.html content=callout version="3.0.0" type="danger" %}
