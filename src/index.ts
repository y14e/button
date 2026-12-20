import { getActiveElement } from 'power-focusable';
import { defaults } from './defaults';
import { resolveOptions } from './options';
import type { ButtonOptions as Options } from './types';

export class Button {
  static defaults: Partial<Options> = {};

  #element!: HTMLElement;
  #settings!: Options;
  #controller: AbortController | null = null;
  #isDestroyed = false;

  constructor(element: HTMLElement, options: Partial<Options> = {}) {
    if (!(element instanceof HTMLElement)) {
      throw new TypeError('Invalid element');
    }

    const settings = resolveOptions(resolveOptions(defaults, Button.defaults), options);

    if (!settings.internal && element.hasAttribute('data-button-initialized')) {
      console.warn('Already initialized');
      return;
    }

    this.#element = element;
    this.#settings = settings;
    this.#initialize();
  }

  destroy(): void {
    if (this.#isDestroyed) {
      return;
    }

    this.#isDestroyed = true;
    this.#controller?.abort();
    this.#controller = null;
    this.#element.removeAttribute('data-button-initialized');
  }

  #initialize(): void {
    this.#controller = new AbortController();
    this.#element.addEventListener('keydown', this.#onKeyDown, { signal: this.#controller.signal });
    this.#settings.internal || this.#element.setAttribute('data-button-initialized', '');
  }

  #onKeyDown = (event: KeyboardEvent): void => {
    const { key, altKey, ctrlKey, metaKey, shiftKey, repeat } = event;

    if (altKey || ctrlKey || metaKey || shiftKey) {
      key === 'Enter' && !metaKey && repeat && event.preventDefault();
      return;
    }

    if (!['Enter', ' '].includes(key)) {
      return;
    }

    event.preventDefault();
    const active = getActiveElement();

    if (!(active instanceof HTMLElement)) {
      return;
    }

    repeat || active.click();
  };
}

export type { Options as ButtonOptions };
