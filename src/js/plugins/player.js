/**
 * --------------------------------------------------------------------------
 * Bootstrap Italia (https://italia.github.io/bootstrap-italia/)
 * Authors: https://github.com/italia/bootstrap-italia/blob/main/AUTHORS
 * Licensed under BSD-3-Clause license (https://github.com/italia/bootstrap-italia/blob/main/LICENSE)
 * --------------------------------------------------------------------------
 */

import BaseComponent from './base-component.js'

import Data from './dom/data'
import SelectorEngine from './dom/selector-engine'

// Video.js 10: each import registers its own custom elements
import '@videojs/html/video/player'
import '@videojs/html/video/compat-skin'
import '@videojs/html/media/youtube-video'
import '@videojs/html/i18n'
import '@videojs/html/i18n/locales/it/register'

const NAME = 'player'

const CLASS_NAME_PLAYER = 'it-player'
const CLASS_NAME_ACTION = 'it-player-action'
const CLASS_NAME_SHOW = 'show'

const TAG_NAME_YOUTUBE = 'youtube-video'

const SELECTOR_TOGGLE = 'video[data-bs-player]'
const SELECTOR_ACTION = '[data-bs-player-action]'
const SELECTOR_OVERLAYABLE = '.acceptoverlayable'
const SELECTOR_OVERLAY = '.acceptoverlay'
const SELECTOR_CONTAINER = 'media-container'

/**
 * Turns a plain `<video>` into a Video.js 10 player.
 * The markup stays library agnostic: the Video.js elements are created here, around the `<video>`.
 */
class Player extends BaseComponent {
  constructor(element, config) {
    super(element, config)

    if (!this._element) {
      return
    }

    this._media = this._element
    this._actions = SelectorEngine.children(this._element.parentElement, SELECTOR_ACTION)
    this._poster = this._element.getAttribute('poster')
    this._render()
  }

  // Getters

  static get NAME() {
    return NAME
  }

  /**
   * The Video.js 10 player element: state and actions are in its `store`
   */
  get player() {
    return this._player
  }

  // Public

  /**
   * Replaces the current media with a YouTube video.
   * Nothing is requested to YouTube before this call.
   */
  setYouTubeVideo(url) {
    const source = { src: url, engine: { youtube: { hl: this._getLanguage(), rel: 0 } } }

    if (this._media.localName === TAG_NAME_YOUTUBE) {
      this._media.source = source
      return
    }

    const media = document.createElement(TAG_NAME_YOUTUBE)
    media.source = source
    // The new media takes over id and instance, so that looking them up by id keeps working
    media.id = this._element.id
    this._element.removeAttribute('id')
    Data.set(media, this.constructor.DATA_KEY, this)

    this._media.replaceWith(media)
    this._media = media
    this._restoreFocus()
  }

  dispose() {
    this._unsubscribe()

    if (this._media !== this._element) {
      Data.remove(this._media, this.constructor.DATA_KEY)
      this._element.id = this._media.id
    }
    if (this._poster) {
      this._element.setAttribute('poster', this._poster)
    }
    this._actions.forEach((action) => action.classList.remove(CLASS_NAME_ACTION, CLASS_NAME_SHOW))
    this._element.setAttribute('controls', '')
    this._wrapper.replaceWith(this._element, ...this._actions)

    super.dispose()
  }

  // Private

  _render() {
    // Without a `lang` of its own, <media-i18n> follows the closest `lang` in the page
    this._wrapper = document.createElement('media-i18n')
    this._player = document.createElement('video-player')
    this._skin = document.createElement('video-compat-skin')
    this._skin.classList.add(CLASS_NAME_PLAYER)

    if (this._poster) {
      this._player.setAttribute('poster', this._poster)
      this._element.removeAttribute('poster')
    }

    this._element.before(this._wrapper)
    this._wrapper.append(this._player)
    this._player.append(this._skin)
    // Children of the skin are slotted in the player container, fullscreen included
    this._skin.append(this._element, ...this._actions)

    // The native controls are the fallback when this file does not load: drop them only now
    this._element.removeAttribute('controls')

    this._actions.forEach((action) => action.classList.add(CLASS_NAME_ACTION))
    this._unsubscribe = this._player.store.subscribe(() => this._toggleActions())
    this._toggleActions()
  }

  _toggleActions() {
    const { controlsVisible } = this._player.store
    this._actions.forEach((action) => action.classList.toggle(CLASS_NAME_SHOW, controlsVisible))
  }

  /**
   * The consent overlay is about to disappear together with the focused button:
   * move the focus to the player, unless the user is somewhere else in the page
   */
  _restoreFocus() {
    const overlay = this._wrapper.closest(SELECTOR_OVERLAYABLE)?.querySelector(SELECTOR_OVERLAY)

    if (overlay?.contains(document.activeElement)) {
      this._skin.shadowRoot.querySelector(SELECTOR_CONTAINER)?.focus()
    }
  }

  _getLanguage() {
    return this._wrapper.closest('[lang]')?.lang || 'it'
  }
}

/**
 * ------------------------------------------------------------------------
 * Data Api implementation
 * ------------------------------------------------------------------------
 */

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  SelectorEngine.find(SELECTOR_TOGGLE).forEach((element) => Player.getOrCreateInstance(element))
}

export default Player
