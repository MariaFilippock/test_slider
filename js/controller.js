/**
 * Controller — обработка событий, обновление модели, обновление представления (MVC).
 */

import { ApiClient } from './api.js';

const MOBILE_WIDTH = 768;

export class CardController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    this.cardEl = null;
    this.swiper = null;
  }

  render(container) {
    this.cardEl = this.view.render(this.model);
    container.appendChild(this.cardEl);
    this._initSwiper();
    this._bindEvents();
  }

  _initSwiper() {
    const sliderEl = this.cardEl.querySelector('.product-card__slider');
    if (!sliderEl || typeof window.Swiper === 'undefined') return;

    const isMobile = window.innerWidth < MOBILE_WIDTH;
    this.swiper = new window.Swiper(sliderEl, {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 0,
      pagination: {
        el: this.cardEl.querySelector('.swiper-pagination'),
        clickable: true
      },
      navigation: {
        prevEl: sliderEl.querySelector('.swiper-button-prev'),
        nextEl: sliderEl.querySelector('.swiper-button-next')
      },
      autoplay: isMobile ? { delay: 3000, disableOnInteraction: false } : false
    });

    const updateAutoplay = () => {
      if (!this.swiper) return;
      if (window.innerWidth < MOBILE_WIDTH) {
        this.swiper.params.autoplay = { delay: 3000, disableOnInteraction: false };
        this.swiper.autoplay.start();
      } else {
        this.swiper.autoplay.stop();
        this.swiper.params.autoplay = false;
      }
    };
    window.addEventListener('resize', updateAutoplay);
  }

  _bindEvents() {
    const card = this.cardEl;
    const on = (selector, eventName, handler) => {
      const element = card.querySelector(selector);
      if (!element) return;
      element.addEventListener(eventName, handler);
    };

    on('.product-card__zoom', 'click', (e) => {
      e.preventDefault();
      this._openGallery();
    });

    on('.product-card__like-wrap', 'click', () => {
      this._toggleLike();
    });

    on('.product-card__materials', 'click', (e) => {
      const btn = e.target.closest('.product-card__material');
      if (!btn) return;

      const materialId = btn.dataset.materialId;
      if (!materialId) return;

      if (this.model.setActiveMaterialById(materialId)) {
        this.view.updateMaterials(card, this.model);
      }
    });
  }

  _openGallery() {
    const items = this.model.slides.map((s) => ({ src: s.src, alt: s.alt }));
    if (typeof window.Fancybox !== 'undefined') {
      window.Fancybox.show(items);
    }
  }

  _toggleLike() {
    const wrap = this.cardEl.querySelector('.product-card__like-wrap');
    if (!wrap || wrap.disabled) return;

    wrap.disabled = true;
    ApiClient.toggleLike(this.model.id, this.model.likes, this.model.liked)
      .then((res) => {
        this.model.setLikes(res.likes, res.liked);
        this.view.updateLikes(this.cardEl, res.likes, res.liked);
      })
      .finally(() => {
        wrap.disabled = false;
      });
  }
}
