import { Component } from '@theme/component';
import { StandardEvents } from '@shopify/events';

/**
 * Progressive enhancement for the Oyaji header.
 *
 * The mobile menu is a native <details> element, so it opens and closes without
 * JavaScript. This component adds Escape-to-close with focus restoration, closes
 * the menu when focus or a click leaves it, and keeps the cart count in sync.
 *
 * @typedef {object} Refs
 * @property {HTMLDetailsElement} [drawer] - The mobile menu disclosure.
 * @property {HTMLElement} [drawerToggle] - The drawer's <summary>.
 * @property {HTMLElement} [cartCount] - The visible cart count badge.
 * @property {HTMLElement} [cartLabel] - Accessible cart label text.
 *
 * @extends {Component<Refs>}
 */
class OyajiHeader extends Component {
  /** @type {AbortController | null} */
  #controller = null;

  connectedCallback() {
    super.connectedCallback();

    this.#controller?.abort();
    this.#controller = new AbortController();
    const { signal } = this.#controller;

    this.addEventListener('keydown', this.#onKeydown, { signal });
    document.addEventListener('click', this.#onDocumentClick, { signal });
    document.addEventListener(StandardEvents.cartLinesUpdate, this.#onCartUpdate, { signal });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#controller?.abort();
    this.#controller = null;
  }

  /** Closes the mobile menu. */
  closeDrawer({ restoreFocus = false } = {}) {
    const { drawer, drawerToggle } = this.refs;
    if (!(drawer instanceof HTMLDetailsElement) || !drawer.open) return;

    drawer.open = false;
    if (restoreFocus) drawerToggle?.focus();
  }

  /** @param {KeyboardEvent} event */
  #onKeydown = (event) => {
    if (event.key !== 'Escape') return;
    const { drawer } = this.refs;
    if (!(drawer instanceof HTMLDetailsElement) || !drawer.open) return;

    event.preventDefault();
    this.closeDrawer({ restoreFocus: true });
  };

  /** @param {MouseEvent} event */
  #onDocumentClick = (event) => {
    const { drawer } = this.refs;
    if (!(drawer instanceof HTMLDetailsElement) || !drawer.open) return;
    if (!(event.target instanceof Node)) return;

    const clickedLink = event.target instanceof Element && event.target.closest('a');
    if (!drawer.contains(event.target) || (clickedLink && drawer.contains(clickedLink))) {
      this.closeDrawer();
    }
  };

  /** @param {import('@shopify/events').CartLinesUpdateEvent} event */
  #onCartUpdate = (event) => {
    event.promise
      ?.then(({ cart, detail }) => {
        const itemCount = cart?.totalQuantity ?? detail?.itemCount;
        if (typeof itemCount === 'number') this.#renderCartCount(itemCount);
      })
      .catch((error) => {
        if (error?.name !== 'AbortError') console.warn('[oyaji-header] Cart update rejected:', error);
      });
  };

  /** @param {number} itemCount */
  #renderCartCount(itemCount) {
    const { cartCount, cartLabel } = this.refs;
    if (cartCount) {
      cartCount.textContent = itemCount > 99 ? '99+' : String(itemCount);
      cartCount.hidden = itemCount === 0;
    }
    if (cartLabel) {
      const template = cartLabel.dataset.labelTemplate ?? '';
      cartLabel.textContent = template.replace('[count]', String(itemCount));
    }
  }
}

if (!customElements.get('oyaji-header')) {
  customElements.define('oyaji-header', OyajiHeader);
}
