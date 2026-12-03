import { default as BaseComponent } from 'bootstrap/js/dist/base-component'
import { type GetInstanceFactory, type GetOrCreateInstanceFactory } from 'bootstrap/js/dist/base-component';

declare class AcceptOverlay extends BaseComponent {
  static get NAME(): string

  /**
   * Static method which allows you to get the instance associated
   * with a DOM element.
   */
  static getInstance: GetInstanceFactory<AcceptOverlay>;
  /**
   * Static method which allows you to get the overlay instance associated with
   * a DOM element, or create a new one in case it wasn’t initialised
   */
  static getOrCreateInstance: GetOrCreateInstanceFactory<
    AcceptOverlay, AcceptOverlay.Options
  >;

  /**
   * @param element The `.acceptoverlay` element or an element inside it
   * (usually the accept button)
   */
  constructor(element: HTMLElement, config: AcceptOverlay.Options)

  _overlayable: HTMLElement
  _toggleElement: HTMLElement
  _isShown: boolean
  _isTransitioning: boolean
  _remember: boolean

  show(): void

  hide(): void

  _isAnimated(): boolean

  _showElement(): void

  _hideElement(): void
}

declare namespace AcceptOverlay {
  interface Options {
    /**
     * Service the consent refers to, used to remember the choice
     * (e.g. `youtube.com`)
     */
    service: string;
  }
}

export { AcceptOverlay }
