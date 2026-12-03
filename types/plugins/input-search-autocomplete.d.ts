import { default as BaseComponent } from 'bootstrap/js/dist/base-component'
import { InputLabel } from './input-label'
import { type GetInstanceFactory, type GetOrCreateInstanceFactory } from 'bootstrap/js/dist/base-component';


declare class InputSearchAutocomplete extends BaseComponent {
  static get NAME(): string
  /**
   * Static method which allows you to get the instance associated
   * with a DOM element.
   */
  static getInstance: GetInstanceFactory<InputSearchAutocomplete>;
  /**
   * Static method which allows you to get the modal instance associated with
   * a DOM element, or create a new one in case it wasn’t initialised
   */
  static getOrCreateInstance: GetOrCreateInstanceFactory<
    InputSearchAutocomplete, Partial<InputSearchAutocomplete.Options>
  >;

  constructor(element: HTMLElement, config?: Partial<InputSearchAutocomplete.Options>)

  _config: any
  _items: any[]
  _autocompleteElement: HTMLUListElement
  _label: InputLabel

  search(): void

  _getConfig(config: any): any

  _getItems(): any

  _init(): void

  _bindEvents(): void

  _createOption(link: any, text: any, label: any, icon: any): HTMLLIElement
}

declare namespace InputSearchAutocomplete {

  interface Options {
    /**
     * Autocomplete elements
     *
     * @default []
     */
    autocomplete: any[],
    /**
     * Allowed HTML tags and attributes for sanitization of option content.
     * Defaults to the DefaultAllowlist extended with `mark`, `svg`, `use`.
     */
    allowList: Record<string, Array<string | RegExp>>,
    /**
     * Enable HTML sanitization of option content. Disable only if `autocomplete`
     * is populated exclusively from trusted sources.
     *
     * @default true
     */
    sanitize: boolean,
    /**
     * Custom sanitization function. If provided, replaces the built-in sanitizer
     * (e.g. pipe through DOMPurify).
     *
     * @default null
     */
    sanitizeFn: ((html: string) => string) | null,
  }

}

export { InputSearchAutocomplete }
