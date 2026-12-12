/*!
 * <dsi-cover> — cover animata di Design System .italia
 * Varianti: bsi (Bootstrap Italia), dev-kit (Dev Kit Italia), ui-kit (UI Kit Italia)
 * Custom element senza dipendenze, SVG generato a runtime. Licenza BSD-3-Clause, come Bootstrap Italia.
 *
 * Uso:
 *   <script type="module" src="dsi-cover.js"></script>
 *   <dsi-cover variant="bsi"></dsi-cover>
 *
 * Attributi:
 *   variant        bsi | dev-kit | ui-kit                     (predefinito: bsi)
 *   finale         hand | none                                (predefinito: hand)
 *   button-class   classi del pulsante di pausa               (predefinito: dsi-cover-toggle)
 *   label-pause    testo del pulsante in riproduzione         (predefinito: "Metti in pausa l'animazione")
 *   label-play     testo del pulsante in pausa                (predefinito: "Riprendi l'animazione")
 *   no-controls    nessun pulsante: la pausa va offerta da fuori con .pause() / .play() (WCAG 2.2.2)
 *   label          se presente, l'SVG diventa role="img" con questo nome; altrimenti è decorativo
 *
 * API: .play(), .pause(), .paused (sola lettura), evento "dsi-cover-toggle" con detail { paused }.
 *
 * Accessibilità e prestazioni:
 *   - con prefers-reduced-motion: reduce mostra un fotogramma fisso (componenti montati), senza pulsante;
 *   - l'animazione si ferma quando la cover è fuori schermo o la scheda è nascosta;
 *   - un eventuale contenuto figlio (es. <img> poster) resta visibile finché il primo fotogramma non è pronto.
 */
;(() => {
  if (customElements.get('dsi-cover')) return

  const NS = 'http://www.w3.org/2000/svg'
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag)
    for (const k in attrs) e.setAttribute(k, attrs[k])
    if (parent) parent.appendChild(e)
    return e
  }

  /* palette (dal video di Design System .italia) */
  const O = '#ff9900',
    L = '#c5dcf2',
    K = '#ffe2ad',
    W = '#ffffff',
    IMG = '#2ea3f2',
    DARK = '#004d99',
    BLU = '#0066cc'
  const COL = { O, L, W, K, C: IMG }

  /* utilità */
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
  const seg = (t, a, b) => cl((t - a) / (b - a))
  const eIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
  const eOut = (t) => 1 - (1 - t) ** 3
  const back = (t) => {
    const c = 1.7
    return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2
  }
  const lerp = (a, b, u) => a + (b - a) * u
  const rgb = (h) => (h.startsWith('#') ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number))
  const mixC = (a, b, u) => {
    const A = rgb(a),
      B = rgb(b)
    return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u))})`
  }
  const bez = (from, to, m, lift = 130) => {
    const c = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - lift]
    return [(1 - m) ** 2 * from[0] + 2 * (1 - m) * m * c[0] + m * m * to[0], (1 - m) ** 2 * from[1] + 2 * (1 - m) * m * c[1] + m * m * to[1]]
  }

  /* icona della mano di Design System .italia (viewBox 0 0 120 120) */
  const HAND = [
    'M53.84,37.23h-.11a2.83,2.83,0,0,0,.1,5.66h.11a2.83,2.83,0,0,0-.1-5.66Z',
    'M67.31,37.25a2.91,2.91,0,0,0-1.07.21,2.83,2.83,0,0,0,1.07,5.45,2.87,2.87,0,0,0,1.07-.21,2.83,2.83,0,0,0-1.07-5.45Z',
    'M80.56,37.25a2.87,2.87,0,0,0-1.07.21,2.83,2.83,0,0,0,1.07,5.45,2.87,2.87,0,0,0,1.07-.21,2.83,2.83,0,0,0-1.07-5.45Z',
    'M93.81,37.25a2.87,2.87,0,0,0-1.07.21,2.83,2.83,0,0,0,1.07,5.45,2.87,2.87,0,0,0,1.07-.21,2.83,2.83,0,0,0-1.07-5.45Z',
    'M102,28V21.51l-56.06,0V28H35.49A15.8,15.8,0,0,0,7,28a14.76,14.76,0,0,0-1,3H18.7v7H5.94a14.76,14.76,0,0,0,1,3,15.8,15.8,0,0,0,28.52,0H45.91V64.23A16.68,16.68,0,0,0,62.52,81h1.4v21H102V41h12V28ZM33.39,38a12.11,12.11,0,0,1-1.34,3,12.75,12.75,0,0,1-21.63,0H21.74V28H10.42a12.75,12.75,0,0,1,21.63,0,12.11,12.11,0,0,1,1.34,3,12.26,12.26,0,0,1,0,7Zm12.52-.06H36.53a14.64,14.64,0,0,0,0-6.88h9.38ZM88.72,24.57H98.91V39.83a5.1,5.1,0,1,1-10.19,0Zm-13.25,0H85.66V39.83a5.1,5.1,0,1,1-10.19,0Zm-13.25,0H72.41V39.83a5.1,5.1,0,1,1-10.19,0ZM49,24.55H59.16V39.83a5.1,5.1,0,0,1-10.19,0ZM62.52,77.91A13.63,13.63,0,0,1,49,64.23v-18l0-.1,0,0a8.13,8.13,0,0,0,11.71-1.6,8.14,8.14,0,0,0,13.26,0,8.14,8.14,0,0,0,13.25,0,8.13,8.13,0,0,0,11.72,1.61l0,0,0,31.75ZM99,99h-32V81H99Zm12-61h-9V31h9Z',
  ]

  /* griglia di cerchi 4×5 nella metà sinistra */
  const grid = (P) => P.flatMap((row, r) => [...row].map((k, c) => ({ x: 106.5 + c * 89, y: 82 + r * 94, r: 38.5, col: COL[k] })))

  /* scene: cornice a destra, componenti, nota */
  const SCENES = {
    bsi: {
      pattern: ['OLLO', 'LOOO', 'OLLO', 'LOOL', 'LOLO'],
      frame: (g) => [
        el('path', { d: 'M574 150H866a12 12 0 0 1 12 12V388a12 12 0 0 1-12 12H574a12 12 0 0 1-12-12V162a12 12 0 0 1 12-12Z' }, g),
        el('path', { d: 'M562 178H878' }, g),
        ...[582, 600, 618].map((x, i) => el('circle', { cx: x, cy: 164, r: 4.5, fill: i ? W : O, stroke: 'none', 'data-fade': '' }, g)),
      ],
      comps: [
        { x: 580, y: 192, w: 280, h: 20, rx: 4, fill: L },
        { x: 580, y: 226, w: 150, h: 18, rx: 4, fill: O },
        { x: 580, y: 252, w: 120, h: 10, rx: 3, fill: L },
        { x: 752, y: 224, w: 108, h: 72, rx: 6, fill: IMG, img: 1 },
        { x: 580, y: 272, w: 104, h: 28, rx: 14, fill: O, label: 'Invia', sel: 1 },
        { x: 580, y: 316, w: 86, h: 66, rx: 8, fill: L },
        { x: 677, y: 316, w: 86, h: 66, rx: 8, fill: L },
        { x: 774, y: 316, w: 86, h: 66, rx: 8, fill: O },
      ],
      note: '.btn-primary',
      noteSide: 'r',
    },
    'dev-kit': {
      pattern: ['WOWW', 'OWOW', 'WWOO', 'OWWO', 'WOOW'],
      frame: (g) => [
        el('path', { d: 'M676 140H762a22 22 0 0 1 22 22V380a22 22 0 0 1-22 22H676a22 22 0 0 1-22-22V162a22 22 0 0 1 22-22Z' }, g),
        el('path', { d: 'M654 362H784' }, g),
        el('circle', { cx: 720, cy: 382, r: 7, fill: O, stroke: 'none', 'data-fade': '' }, g),
      ],
      comps: [
        { x: 670, y: 160, w: 84, h: 14, rx: 3, fill: O },
        { x: 670, y: 182, w: 60, h: 14, rx: 3, fill: L },
        { x: 670, y: 206, w: 100, h: 58, rx: 6, fill: IMG, img: 1 },
        { x: 670, y: 276, w: 44, h: 22, rx: 11, fill: L, knob: 1 },
        { x: 670, y: 312, w: 100, h: 30, rx: 15, fill: O, label: 'Invia', sel: 1 },
      ],
      note: '<it-button>',
      noteSide: 'l',
    },
    'ui-kit': {
      pattern: ['KOOK', 'OKKO', 'KOKK', 'KKOO', 'OKOK'],
      frame: (g) => [
        el('path', { d: 'M552 128H888a12 12 0 0 1 12 12V400a12 12 0 0 1-12 12H552a12 12 0 0 1-12-12V140a12 12 0 0 1 12-12Z' }, g),
        ...[
          [540, 128],
          [900, 128],
          [540, 412],
          [900, 412],
        ].map(([x, y]) => el('rect', { x: x - 6, y: y - 6, width: 12, height: 12, fill: O, stroke: 'none', 'data-fade': '' }, g)),
      ],
      comps: [
        { x: 562, y: 150, w: 120, h: 86, rx: 8, fill: O, aa: 1 },
        { x: 702, y: 150, w: 176, h: 118, rx: 6, fill: W, img: 1, imgStroke: BLU },
        { x: 562, y: 256, w: 120, h: 96, rx: 6, fill: IMG, play: 1 },
        { x: 702, y: 282, w: 128, h: 34, rx: 17, fill: O, label: 'Invia', sel: 1 },
        { x: 562, y: 374, w: 28, h: 28, rx: 14, fill: O },
        { x: 600, y: 374, w: 28, h: 28, rx: 14, fill: L },
        { x: 638, y: 374, w: 28, h: 28, rx: 14, fill: IMG },
        { x: 676, y: 374, w: 28, h: 28, rx: 14, fill: W },
      ],
      note: 'Button/Primary',
      noteSide: 'u',
    },
  }
  SCENES.bootstrap = SCENES.bsi

  /* tempi (secondi) */
  const FS = 3,
    FC = [720, 270],
    R1 = 70 // cerchio del finale, centro e raggio al centro della metà destra
  const POSTER_T = 6 // fotogramma fisso: componenti montati

  let uid = 0
  const STYLE_ID = 'dsi-cover-style'
  const css = `
:where(dsi-cover){display:block}
:where(dsi-cover) > svg{display:block;width:100%;height:auto;font-family:inherit}
:where(dsi-cover[data-ready]) > :not(svg):not(.dsi-cover-controls){display:none}
:where(.dsi-cover-controls){margin-top:.75rem;text-align:end}
:where(.dsi-cover-controls[hidden]){display:none}
:where(.dsi-cover-toggle){font:inherit}`

  class DsiCover extends HTMLElement {
    static get observedAttributes() {
      return ['variant', 'finale', 'label', 'label-pause', 'label-play', 'button-class', 'no-controls']
    }

    constructor() {
      super()
      this._id = 'dsic' + ++uid
      this._T = 0
      this._userPaused = false
      this._visible = true
      this._raf = 0
      this._last = 0
      this._tick = this._tick.bind(this)
      this._onVis = () => this._update()
      this._mq = window.matchMedia('(prefers-reduced-motion: reduce)')
      this._onMq = () => {
        this._update()
        this._render()
      }
    }

    connectedCallback() {
      if (!document.getElementById(STYLE_ID)) {
        const s = document.createElement('style')
        s.id = STYLE_ID
        s.textContent = css
        document.head.appendChild(s)
      }
      if (!this._svg) this._setup()
      this._build()
      this._io = new IntersectionObserver((es) => {
        this._visible = es.some((e) => e.isIntersecting)
        this._update()
      })
      this._io.observe(this)
      document.addEventListener('visibilitychange', this._onVis)
      this._mq.addEventListener ? this._mq.addEventListener('change', this._onMq) : this._mq.addListener(this._onMq)
      this._render()
      this.setAttribute('data-ready', '')
      // il poster (contenuto figlio) si nasconde in linea, così nessun CSS della pagina lo rimostra
      for (const ch of this.children) if (ch !== this._svg && ch !== this._ctl) ch.style.display = 'none'
      this._update()
    }

    disconnectedCallback() {
      cancelAnimationFrame(this._raf)
      this._raf = 0
      if (this._io) this._io.disconnect()
      document.removeEventListener('visibilitychange', this._onVis)
      this._mq.removeEventListener ? this._mq.removeEventListener('change', this._onMq) : this._mq.removeListener(this._onMq)
    }

    attributeChangedCallback(name) {
      if (!this._svg) return
      if (name === 'variant' || name === 'finale') {
        this._build()
        this._render()
      } else this._syncButton()
    }

    /* API */
    play() {
      this._userPaused = false
      this._update()
      this._emit()
    }
    pause() {
      this._userPaused = true
      this._update()
      this._emit()
    }
    get paused() {
      return this._userPaused || this._mq.matches
    }

    _emit() {
      this._syncButton()
      this.dispatchEvent(new CustomEvent('dsi-cover-toggle', { detail: { paused: this.paused }, bubbles: true }))
    }

    get _loop() {
      return this.getAttribute('finale') === 'none' ? 9 : 15
    }

    /* struttura fissa */
    _setup() {
      const svg = (this._svg = el('svg', { viewBox: '0 0 960 540', focusable: 'false' }))
      this._defs = el('defs', {}, svg)
      el('rect', { width: 960, height: 540, fill: BLU }, svg)
      el('rect', { x: 480, width: 480, height: 540, fill: DARK }, svg)
      this._gSrc = el('g', {}, svg)
      this._gFrame = el('g', { fill: 'none', stroke: W, 'stroke-width': 6, 'stroke-linejoin': 'round' }, svg)
      this._gComps = el('g', {}, svg)
      this._gNote = el('g', { opacity: 0 }, svg)
      const fin = (this._gFin = el('g', { opacity: 0 }, svg))
      const ff = el('filter', { id: this._id + '-fb', x: '-60%', y: '-60%', width: '220%', height: '220%' }, this._defs)
      this._finGb = el('feGaussianBlur', { stdDeviation: 0 }, ff)
      this._finShape = el('rect', {}, fin)
      this._ring1 = el('circle', { fill: 'none', stroke: O, 'stroke-width': 6, opacity: 0 }, fin)
      this._ring2 = el('circle', { fill: 'none', stroke: W, 'stroke-width': 3, opacity: 0 }, fin)
      this._hand = el('g', { fill: W }, fin)
      HAND.forEach((d) => el('path', { d }, this._hand))
      this.appendChild(svg)

      // il pulsante sta in un contenitore proprio: classi come .btn (inline-block) non ne cambiano la posizione
      const c = (this._ctl = document.createElement('div'))
      c.className = 'dsi-cover-controls'
      const b = (this._btn = document.createElement('button'))
      b.type = 'button'
      b.addEventListener('click', () => (this._userPaused ? this.play() : this.pause()))
      c.appendChild(b)
      this.appendChild(c)
    }

    _syncButton() {
      const b = this._btn
      if (!b) return
      b.className = this.getAttribute('button-class') || 'dsi-cover-toggle'
      this._ctl.hidden = this.hasAttribute('no-controls') || this._mq.matches
      b.textContent = this._userPaused
        ? this.getAttribute('label-play') || "Riprendi l'animazione"
        : this.getAttribute('label-pause') || "Metti in pausa l'animazione"
      const label = this.getAttribute('label')
      if (label) {
        this._svg.setAttribute('role', 'img')
        this._svg.setAttribute('aria-label', label)
        this._svg.removeAttribute('aria-hidden')
      } else {
        this._svg.setAttribute('aria-hidden', 'true')
        this._svg.removeAttribute('role')
        this._svg.removeAttribute('aria-label')
      }
    }

    /* contenuto della scena */
    _build() {
      const S = (this._S = SCENES[this.getAttribute('variant')] || SCENES.bsi)
      ;[this._gSrc, this._gFrame, this._gComps, this._gNote].forEach((g) => g.replaceChildren())
      this._defs.querySelectorAll('[data-comp]').forEach((f) => f.remove())
      const srcs = grid(S.pattern)
      // ogni componente prende un cerchio del colore più vicino, dalle righe in basso
      const ok = { [O]: ['O'], [L]: ['L', 'W', 'K'], [W]: ['W', 'K', 'L'], [IMG]: ['C', 'L', 'W'] }
      const used = new Set([FS])
      const pick = S.comps.map((c) => {
        const want = (ok[c.fill] || []).map((k) => COL[k])
        let p = null
        for (const pref of [true, false]) for (let i = 8; i < 20 && p === null; i++) if (!used.has(i) && (!pref || want.includes(srcs[i].col))) p = i
        used.add(p)
        return p
      })
      this._src = srcs.map((s) => ({ ...s, e: el('circle', { cx: s.x, cy: s.y, r: s.r, fill: s.col }, this._gSrc) }))
      this._frame = S.frame(this._gFrame)
      this._frame.forEach((e) => {
        if (!e.hasAttribute('data-fade')) {
          e.setAttribute('pathLength', 1)
          e.setAttribute('stroke-dasharray', 1)
        }
      })
      this._comps = S.comps.map((c, i) => {
        const g = el('g', {}, this._gComps)
        const f = el('filter', { id: `${this._id}-b${i}`, x: '-60%', y: '-60%', width: '220%', height: '220%', 'data-comp': '' }, this._defs)
        const gb = el('feGaussianBlur', { stdDeviation: 0 }, f)
        const r = el('rect', { opacity: 0 }, g),
          extra = el('g', { opacity: 0 }, g)
        let draw = null
        if (c.img) {
          el('circle', { cx: c.x + c.w - 20, cy: c.y + 18, r: 8, fill: c.imgStroke || W }, extra)
          draw = el(
            'path',
            {
              d: `M${c.x + 10} ${c.y + c.h - 10}L${c.x + c.w * 0.38} ${c.y + c.h * 0.45}L${c.x + c.w * 0.6} ${c.y + c.h * 0.7}L${c.x + c.w * 0.72} ${c.y + c.h * 0.55}L${c.x + c.w - 10} ${c.y + c.h - 10}`,
              fill: 'none',
              stroke: c.imgStroke || DARK,
              'stroke-width': 6,
              'stroke-linejoin': 'round',
              'stroke-linecap': 'round',
              pathLength: 1,
              'stroke-dasharray': 1,
            },
            extra
          )
        }
        if (c.label)
          el('text', { x: c.x + c.w / 2, y: c.y + c.h / 2 + 6, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 600, fill: DARK }, extra).textContent =
            c.label
        if (c.knob) el('circle', { cx: c.x + c.w - 11, cy: c.y + c.h / 2, r: 8, fill: O }, extra)
        if (c.aa) {
          el('path', { d: `M${c.x + 14} ${c.y + c.h - 1}L${c.x + 14} ${c.y + c.h + 20}L${c.x + 34} ${c.y + c.h - 1}Z`, fill: O }, extra)
          el('text', { x: c.x + c.w / 2, y: c.y + c.h / 2 + 17, 'text-anchor': 'middle', 'font-size': 50, 'font-weight': 700, fill: W }, extra).textContent =
            'Aa'
        }
        if (c.play)
          el(
            'path',
            {
              d: `M${c.x + c.w / 2 - 12} ${c.y + c.h / 2 - 17}L${c.x + c.w / 2 + 16} ${c.y + c.h / 2}L${c.x + c.w / 2 - 12} ${c.y + c.h / 2 + 17}Z`,
              fill: BLU,
            },
            extra
          )
        return { ...c, i, s: pick[i], r, extra, gb, draw, fid: `url(#${this._id}-b${i})` }
      })
      // nota: selezione con maniglie e nome del componente
      const s = S.comps.find((c) => c.sel),
        a = this._gNote,
        p = 4
      el('rect', { x: s.x - p, y: s.y - p, width: s.w + 2 * p, height: s.h + 2 * p, fill: 'none', stroke: W, 'stroke-width': 1.5 }, a)
      ;[
        [s.x - p, s.y - p],
        [s.x + s.w + p, s.y - p],
        [s.x - p, s.y + s.h + p],
        [s.x + s.w + p, s.y + s.h + p],
      ].forEach(([x, y]) => el('rect', { x: x - 4, y: y - 4, width: 8, height: 8, fill: W, stroke: DARK, 'stroke-width': 1.5 }, a))
      const tw = S.note.length * 9.6 + 20
      let bx, by, l
      if (S.noteSide === 'r') {
        bx = s.x + s.w + 26
        by = s.y + s.h / 2 - 14
        l = [s.x + s.w + p, s.y + s.h / 2, bx, s.y + s.h / 2]
      } else if (S.noteSide === 'l') {
        bx = s.x - p - 22 - tw
        by = s.y + s.h / 2 - 14
        l = [s.x - p, s.y + s.h / 2, bx + tw, s.y + s.h / 2]
      } else {
        bx = s.x + s.w / 2 - tw / 2
        by = s.y + s.h + 26
        l = [s.x + s.w / 2, s.y + s.h + p, s.x + s.w / 2, by]
      }
      el('line', { x1: l[0], y1: l[1], x2: l[2], y2: l[3], stroke: W, 'stroke-width': 1.5 }, a)
      el('rect', { x: bx, y: by, width: tw, height: 28, rx: 6, fill: W }, a)
      el(
        'text',
        { x: bx + 10, y: by + 19, 'font-size': 15, 'font-family': 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace', fill: DARK },
        a
      ).textContent = S.note
      this._syncButton()
    }

    /* ciclo */
    _update() {
      const run = !this.paused && this._visible && !document.hidden && this.isConnected
      if (run && !this._raf) {
        this._last = performance.now()
        this._raf = requestAnimationFrame(this._tick)
      }
      if (!run && this._raf) {
        cancelAnimationFrame(this._raf)
        this._raf = 0
      }
      this._syncButton()
    }

    _tick(now) {
      this._T += Math.min(0.1, (now - this._last) / 1000) // niente salti dopo una pausa del browser
      this._last = now
      this._render()
      this._raf = requestAnimationFrame(this._tick)
    }

    _framePhase(t, T, LOOP, none) {
      // 0 nascosta, 1 disegnata; da zero solo al primo giro
      if (t < 1.1) return T < LOOP ? eIO(seg(t, 0.2, 1.1)) : 1
      if (t < 8 || none) return 1
      if (t < 8.7) return 1 - eIO(seg(t, 8, 8.7))
      if (t < LOOP - 0.8) return 0
      return eIO(seg(t, LOOP - 0.8, LOOP - 0.05))
    }

    _render() {
      if (!this._S) return
      const reduce = this._mq.matches
      const LOOP = this._loop,
        none = this.getAttribute('finale') === 'none'
      const T = reduce ? LOOP + POSTER_T : this._T
      const t = ((T % LOOP) + LOOP) % LOOP

      const fp = this._framePhase(t, T, LOOP, none)
      this._frame.forEach((e) => (e.hasAttribute('data-fade') ? e.setAttribute('opacity', cl(fp * 3 - 2)) : e.setAttribute('stroke-dashoffset', 1 - fp)))

      const taken = new Set()
      if (!none) this._finale(t, taken)
      const n = this._comps.length
      this._comps.forEach((c) => {
        const s = this._src[c.s],
          go = 1.3 + c.i * 0.3,
          bk = 7 + (n - 1 - c.i) * 0.1
        let u = 0
        if (t >= go && t < bk) u = seg(t, go, go + 1)
        else if (t >= bk) u = 1 - seg(t, bk, bk + 0.8)
        if (u > 0) taken.add(c.s)
        const m = eIO(u),
          fu = seg(u, 0.5, 1),
          f = fu < 1 ? back(fu) : 1
        const [bx, by] = bez([s.x, s.y], [c.x + c.w / 2, c.y + c.h / 2], m)
        const D = s.r * 2,
          w = Math.max(4, lerp(D, c.w, f)),
          h = Math.max(4, lerp(D, c.h, f)),
          rx = lerp(D / 2, c.rx, cl(f))
        const bl = u > 0 && u < 1 ? 6 * Math.sin(Math.PI * cl(u / 0.8)) : 0
        if (bl > 0.3) {
          c.gb.setAttribute('stdDeviation', bl.toFixed(2))
          c.r.setAttribute('filter', c.fid)
        } else c.r.removeAttribute('filter')
        c.r.setAttribute('x', bx - w / 2)
        c.r.setAttribute('y', by - h / 2)
        c.r.setAttribute('width', w)
        c.r.setAttribute('height', h)
        c.r.setAttribute('rx', Math.min(rx, h / 2, w / 2))
        c.r.setAttribute('fill', mixC(s.col, c.fill, cl(f)))
        c.r.setAttribute('opacity', u > 0 ? 1 : 0)
        c.extra.setAttribute('opacity', cl((u - 0.9) / 0.1))
        if (c.draw) c.draw.setAttribute('stroke-dashoffset', 1 - eOut(cl((u - 0.92) / 0.08)))
      })
      this._src.forEach((s, i) => {
        if (taken.has(i)) {
          s.e.setAttribute('fill', 'none')
          s.e.setAttribute('stroke', s.col)
          s.e.setAttribute('stroke-width', 3)
          s.e.setAttribute('r', s.r - 1.5)
        } else {
          s.e.setAttribute('fill', s.col)
          s.e.removeAttribute('stroke')
          s.e.setAttribute('r', s.r)
        }
      })
      this._gNote.setAttribute('opacity', Math.min(seg(t, 5, 5.4), 1 - seg(t, 6.7, 7)))
    }

    /* finale: il cerchio vola a destra, si apre in un campo blu Italia sulla metà destra, la mano bianca resta un momento,
       pulsa con due onde, poi il campo si richiude in un cerchio che torna nella griglia */
    _finale(t, taken) {
      const g = this._gFin
      if (t < 8.7 || t >= 14.5) {
        g.setAttribute('opacity', 0)
        return
      }
      g.setAttribute('opacity', 1)
      taken.add(FS)
      const s = this._src[FS],
        r = this._finShape
      let x,
        y,
        w,
        h,
        rx,
        col,
        bl = 0
      const fly = (u, from, to, ra, rb) => {
        const m = eIO(u),
          [cx, cy] = bez(from, to, m)
        return [cx, cy, lerp(ra, rb, m)]
      }
      if (t < 9.6) {
        const u = seg(t, 8.7, 9.6),
          [cx, cy, rr] = fly(u, [s.x, s.y], FC, s.r, R1)
        x = cx - rr
        y = cy - rr
        w = h = rr * 2
        rx = rr
        col = s.col
        bl = 6 * Math.sin(Math.PI * cl(u / 0.85))
      } else if (t < 13.4) {
        const e = t < 10.2 ? eIO(seg(t, 9.6, 10.2)) : 1 - eIO(seg(t, 12.9, 13.4))
        x = lerp(FC[0] - R1, 480, e)
        y = lerp(FC[1] - R1, 0, e)
        w = lerp(R1 * 2, 480, e)
        h = lerp(R1 * 2, 540, e)
        rx = lerp(R1, 0, e)
        col = t < 10.2 ? mixC(s.col, BLU, seg(t, 9.6, 9.95)) : BLU
      } else {
        const u = seg(t, 13.4, 14.4),
          [cx, cy, rr] = fly(u, FC, [s.x, s.y], R1, s.r)
        x = cx - rr
        y = cy - rr
        w = h = rr * 2
        rx = rr
        col = mixC(BLU, s.col, seg(u, 0.55, 0.85))
        bl = 6 * Math.sin(Math.PI * cl(u / 0.85))
      }
      r.setAttribute('x', x)
      r.setAttribute('y', y)
      r.setAttribute('width', w)
      r.setAttribute('height', h)
      r.setAttribute('rx', Math.min(rx, w / 2, h / 2))
      r.setAttribute('fill', col)
      if (bl > 0.3) {
        this._finGb.setAttribute('stdDeviation', bl.toFixed(2))
        r.setAttribute('filter', `url(#${this._id}-fb)`)
      } else r.removeAttribute('filter')
      // mano: entra con un piccolo rimbalzo, resta, pulsa una volta, esce
      const inn = seg(t, 10, 10.45),
        out = seg(t, 12.55, 12.9),
        pop = Math.sin(Math.PI * seg(t, 11.6, 12))
      const k = 1.65 * (t < 12.55 ? (0.8 + 0.2 * back(inn)) * (1 + 0.07 * pop) : 1 - 0.25 * eIO(out))
      this._hand.setAttribute('opacity', Math.min(cl(inn * 2), 1 - out))
      this._hand.setAttribute('transform', `translate(${FC[0] - 60 * k} ${FC[1] - 62 * k}) scale(${k})`)
      // evidenza: due onde concentriche
      ;[
        [this._ring1, 11.6, 1],
        [this._ring2, 11.8, 0.8],
      ].forEach(([c, a, op]) => {
        const u = seg(t, a, a + 1)
        c.setAttribute('cx', FC[0])
        c.setAttribute('cy', FC[1])
        c.setAttribute('r', lerp(115, 250, eOut(u)))
        c.setAttribute('opacity', u > 0 && u < 1 ? op * (1 - u) : 0)
      })
    }
  }

  customElements.define('dsi-cover', DsiCover)
})()
