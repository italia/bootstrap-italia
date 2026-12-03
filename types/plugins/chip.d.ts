import { default as BaseComponent } from 'bootstrap/js/dist/base-component'
import { type GetInstanceFactory, type GetOrCreateInstanceFactory } from 'bootstrap/js/dist/base-component';

declare class Chip extends BaseComponent {
  static get NAME(): string

  /**
   * Static method which allows you to get the instance associated
   * with a DOM element.
   */
  static getInstance: GetInstanceFactory<Chip>;
  /**
   * Static method which allows you to get the chip instance associated with
   * a DOM element, or create a new one in case it wasn’t initialised
   */
  static getOrCreateInstance: GetOrCreateInstanceFactory<Chip>;

  constructor(element: HTMLElement)

  /**
   * Removes the chip from the DOM, unless the close event is prevented.
   */
  close(): void

  _destroyElement(): void
}

declare namespace Chip {
  enum Events {
    /**
     * Fires immediately when the close instance method is called.
     * Can be prevented with event.preventDefault().
     */
    close = 'close.bs.chip',

    /**
     * Fired when the chip has been removed from the DOM.
     */
    closed = 'closed.bs.chip',
  }
}

export { Chip }
