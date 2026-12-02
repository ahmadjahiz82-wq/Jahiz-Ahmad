/* PAW & CO. – theme behaviours (slider, dog advisor, sticky add-to-cart, cart upsell). */
(() => {
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Product slider ---------- */
  if (!customElements.get('pc-slider')) {
    class PcSlider extends HTMLElement {
      connectedCallback() {
        this.track = this.querySelector('.pc-slider__track');
        this.prev = this.querySelector('[data-pc-prev]');
        this.next = this.querySelector('[data-pc-next]');
        if (!this.track) return;
        this.prev?.addEventListener('click', () => this.go(-1));
        this.next?.addEventListener('click', () => this.go(1));
        this.track.addEventListener('scroll', () => this.update(), { passive: true });
        window.addEventListener('resize', () => this.update());
        this.update();
      }

      go(direction) {
        const slide = this.track.querySelector('.pc-slider__slide');
        const step = slide ? slide.getBoundingClientRect().width + 16 : this.track.clientWidth * 0.8;
        this.track.scrollBy({ left: direction * step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }

      update() {
        const max = this.track.scrollWidth - this.track.clientWidth - 2;
        if (this.prev) this.prev.disabled = this.track.scrollLeft <= 2;
        if (this.next) this.next.disabled = this.track.scrollLeft >= max;
        this.classList.toggle('pc-slider--static', max <= 0);
      }
    }
    customElements.define('pc-slider', PcSlider);
  }

  /* ---------- Dog advisor ---------- */
  if (!customElements.get('pc-dog-advisor')) {
    class PcDogAdvisor extends HTMLElement {
      connectedCallback() {
        this.steps = [...this.querySelectorAll('[data-pc-step]')];
        this.results = this.querySelector('[data-pc-results]');
        this.progressText = this.querySelector('[data-pc-progress-text]');
        this.progressBar = this.querySelector('[data-pc-progress-bar]');

        this.querySelectorAll('input[name="size"]').forEach((input) =>
          input.addEventListener('change', () => this.show(2))
        );
        this.querySelectorAll('input[name="chew"]').forEach((input) =>
          input.addEventListener('change', () => this.showResult())
        );
        this.querySelector('[data-pc-back]')?.addEventListener('click', () => this.show(1));
        this.querySelector('[data-pc-restart]')?.addEventListener('click', () => this.restart());
        this.show(1, false);
      }

      setProgress(step) {
        if (this.progressText) {
          const { template, done } = this.progressText.dataset;
          this.progressText.textContent = step > 2 ? done : template.replace('[current]', String(step));
        }
        if (this.progressBar) this.progressBar.style.width = `${Math.min(step, 3) * 33.34}%`;
      }

      show(step, focus = true) {
        this.dataset.step = String(step);
        this.steps.forEach((el) => (el.hidden = el.dataset.pcStep !== String(step)));
        if (this.results) this.results.hidden = true;
        this.setProgress(step);
        if (focus) this.querySelector(`[data-pc-step="${step}"] input`)?.focus();
      }

      showResult() {
        const size = this.querySelector('input[name="size"]:checked')?.value || 'any';
        const chew = this.querySelector('input[name="chew"]:checked')?.value || 'any';
        const candidates = [...this.querySelectorAll('.pc-advisor__result')];
        const match =
          candidates.find(
            (el) =>
              (el.dataset.size === size || el.dataset.size === 'any') &&
              (el.dataset.chew === chew || el.dataset.chew === 'any')
          ) || candidates[candidates.length - 1];

        candidates.forEach((el) => (el.hidden = el !== match));
        if (match) {
          const sizeLabel = size.toUpperCase();
          match.querySelectorAll('[data-pc-size-token]').forEach((el) => (el.textContent = sizeLabel));
          const text = match.querySelector('[data-pc-template]');
          if (text) text.textContent = text.dataset.pcTemplate.replace(/\[größe\]/gi, sizeLabel);
        }
        this.steps.forEach((el) => (el.hidden = true));
        this.dataset.step = 'result';
        this.setProgress(3);
        if (this.results) {
          this.results.hidden = false;
          this.results.focus({ preventScroll: true });
        }
      }

      restart() {
        this.querySelectorAll('input[type="radio"]').forEach((input) => (input.checked = false));
        this.show(1);
      }
    }
    customElements.define('pc-dog-advisor', PcDogAdvisor);
  }

  /* ---------- Sticky add to cart (mobile) ---------- */
  if (!customElements.get('pc-sticky-atc')) {
    class PcStickyAtc extends HTMLElement {
      connectedCallback() {
        const sectionId = this.dataset.section;
        this.form = document.getElementById(this.dataset.form);
        this.mainButton = document.getElementById(`ProductSubmitButton-${sectionId}`);
        this.priceSource = document.getElementById(`price-${sectionId}`);
        this.price = this.querySelector('[data-sticky-price]');
        this.button = this.querySelector('[data-sticky-button]');
        this.label = this.querySelector('[data-sticky-label]');
        if (!this.form || !this.mainButton) return;

        const observer = new IntersectionObserver(
          ([entry]) => {
            const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
            this.toggle(passed);
          },
          { threshold: 0 }
        );
        observer.observe(this.mainButton);

        this.sync();
        const productInfo = this.closest('product-info') || document;
        this.mutationObserver = new MutationObserver(() => {
          window.clearTimeout(this.syncTimer);
          this.syncTimer = window.setTimeout(() => this.sync(), 60);
        });
        this.mutationObserver.observe(productInfo, { subtree: true, childList: true, attributes: true, attributeFilter: ['disabled'] });
      }

      toggle(visible) {
        this.classList.toggle('is-visible', visible);
        this.setAttribute('aria-hidden', visible ? 'false' : 'true');
        this.button.tabIndex = visible ? 0 : -1;
      }

      sync() {
        const mainButton = document.getElementById(this.mainButton.id) || this.mainButton;
        this.mainButton = mainButton;
        this.button.disabled = mainButton.disabled;
        const mainLabel = mainButton.querySelector('span');
        if (mainLabel && this.label) this.label.textContent = mainLabel.textContent.trim();
        const source = document.getElementById(this.priceSource?.id || '');
        const current = source?.querySelector('.price-item--sale, .price-item--regular');
        if (current && this.price) this.price.textContent = current.textContent.trim();
      }
    }
    customElements.define('pc-sticky-atc', PcStickyAtc);
  }

  /* ---------- Cart drawer upsell: one-tap add ---------- */
  document.addEventListener('click', async (event) => {
    const trigger = event.target.closest('[data-pc-upsell-add]');
    if (!trigger) return;
    event.preventDefault();
    const cartDrawer = document.querySelector('cart-drawer');
    trigger.disabled = true;
    trigger.classList.add('is-loading');
    try {
      const sections = cartDrawer ? cartDrawer.getSectionsToRender().map((s) => s.id) : [];
      const response = await fetch(`${window.routes.cart_add_url}.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          items: [{ id: Number(trigger.dataset.pcUpsellAdd), quantity: 1 }],
          sections,
          sections_url: window.location.pathname,
        }),
      });
      const state = await response.json();
      if (!response.ok || state.status) throw new Error(state.description || 'Cart error');
      if (cartDrawer && state.sections) {
        cartDrawer.renderContents({ ...state, id: state.items?.[0]?.id });
      } else {
        window.location.href = window.routes.cart_url;
      }
      if (typeof publish === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
        publish(PUB_SUB_EVENTS.cartUpdate, { source: 'pawco-upsell', cartData: state });
      }
    } catch (error) {
      console.error(error);
      window.location.href = window.routes.cart_url;
    } finally {
      trigger.disabled = false;
      trigger.classList.remove('is-loading');
    }
  });
})();
