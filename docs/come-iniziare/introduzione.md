---
layout: docs
group: come-iniziare
permalink: /
redirect_from:
  - /come-iniziare/
  - /docs/come-iniziare/
  - /docs/
  - /docs/come-iniziare/introduzione/
toc: true
title: Bootstrap Italia
description: Il framework CSS e JavaScript del Design system .italia per sviluppare le interfacce dei servizi digitali della Pubblica Amministrazione.
---

<div class="bd-cover">
  <div class="bd-cover-media" aria-hidden="true">
    <img src="{{ site.baseurl }}/docs/assets/img/cover/cover.webp" alt="" aria-hidden="true" width="600" height="450">
    <canvas width="800" height="600"></canvas>
  </div>
  <button type="button" class="btn btn-outline-primary btn-xs bd-cover-toggle" hidden>Metti in pausa l'animazione</button>
</div>

{% capture alpha_warning %}
### In fase beta

Bootstrap Italia 3 è ancora in lavorazione e alcune classi o API possono cambiare prima della versione stabile. Se vieni dalla versione 2, consulta la [guida alla migrazione]({{ site.baseurl }}/docs/come-iniziare/migrazione-dalla-versione-2/) e le [breaking change]({{ site.baseurl }}/docs/breaking-change/).

[Partecipa allo sviluppo su GitHub]({{ site.repo }})
{% endcapture %}{% include callout.html content=alpha_warning type="warning" %}

## Cos'è Bootstrap Italia

Bootstrap Italia è una risorsa *open source* del [Design system .italia](https://designers.italia.it/design-system/): mette a disposizione i fondamenti e i componenti di [UI Kit Italia](https://github.com/italia/design-ui-kit) come codice HTML, CSS e JavaScript pronto all'uso, secondo le [Linee guida di design per i siti internet e i servizi digitali della Pubblica Amministrazione](https://designers.italia.it/norme-e-riferimenti/).

{% if site.v2_docs_url != '' %}Se usi ancora la versione 2, la sua documentazione è [disponibile qui]({{ site.v2_docs_url }}).{% endif %}

### Il rapporto con Bootstrap

Bootstrap Italia nasce da [Bootstrap {{ site.bootstrap_version }}](https://getbootstrap.com/): ne riprende la griglia, le classi di utilità e parte dei componenti e dei plugin JavaScript. Dalla versione 3 li adatta al Design system .italia e non ne include tutte le funzioni così come sono: alcune parti sono state alleggerite o funzionano in modo diverso, e colori, tipografia e spazi passano dai [design token]({{ site.baseurl }}/docs/personalizzare-la-libreria/design-token/) e dalle [variabili CSS]({{ site.baseurl }}/docs/personalizzare-la-libreria/variabili-css/).

Dove classi e plugin di Bootstrap sono rimasti, restano compatibili. Per tutto il resto il riferimento è questa documentazione, non quella di Bootstrap.

## Come iniziare

**1.** Installa il pacchetto `npm`:

```sh
npm i bootstrap-italia@latest --save
```

**2.** Importa gli stili nel tuo file Sass:

```scss
@use 'bootstrap-italia/src/scss/bootstrap-italia.scss';
```

**3.** Importa i moduli JavaScript dei componenti che usi e carica i font:

```js
import { Collapse, loadFonts } from 'bootstrap-italia'

loadFonts('/fonts')
```

Senza `npm` puoi scaricare i file compilati e includerli nella pagina. Tutte le opzioni, dall'import selettivo dei moduli Sass e JavaScript alle impostazioni globali, sono nella pagina [Installazione]({{ site.baseurl }}/docs/come-iniziare/installazione/).

## Contribuire

Il [codice di Bootstrap Italia]({{ site.repo }}) è pubblico e in continua evoluzione. Per contribuire leggi la [guida per chi contribuisce]({{ site.repo }}blob/main/CONTRIBUTING.md) e [come compilare il codice sorgente]({{ site.baseurl }}/docs/come-iniziare/strumenti-di-compilazione/). Per tutto il design system c'è la pagina [Come contribuire](https://designers.italia.it/design-system/come-contribuire/) di Designers Italia.

Se non sai da dove cominciare, guarda le [issue aperte]({{ site.repo }}issues) o scrivi nel canale [#design-system](https://developersitalia.slack.com/messages/C7VPAUVB3/) dello [Slack di Developers Italia](https://slack.developers.italia.it/).

## Licenza

Bootstrap Italia è distribuito con [licenza BSD-3-Clause]({{ site.repo }}blob/main/LICENSE). Rispetto alla classica GPL, questa licenza consente di modificare e ridistribuire il software in varie modalità, anche di tipo *closed-source*.
