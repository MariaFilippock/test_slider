/**
 * View — построение DOM мини-карточки по данным модели (БЭМ).
 * Верстка выводится через template string с отступами по уровням (дети сдвинуты вправо).
 */

function escapeHtml(str) {
  if (str == null) {
    return ''
  }

  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function formatPrice(value) {
  if (value == null) return '0';
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export class CardView {
  renderSlides(slides) {
    return slides
      .map(
        (slide) =>
          `<div class="product-card__slide swiper-slide">
          <img src="${escapeHtml(slide.src)}" alt="${escapeHtml(slide.alt || '')}" loading="lazy">
        </div>`
      )
      .join('');
  }

  renderMaterials(materials, activeIndex) {
    return materials
      .map(
        (material, i) =>
          `<button type="button" class="product-card__material${i === activeIndex ? ' product-card__material_active' : ''}" data-material-id="${escapeHtml(material.id)}">
          <span class="product-card__material-icon">
            <img src="images/check_icon.svg" alt="" width="11" height="8" class="product-card__material-icon-img">
          </span>
          ${escapeHtml(material.name)}
        </button>`
      )
      .join('');
  }

  renderActions(model, likeClass) {
    return `<div class="product-card__actions">
          <button type="button" class="product-card__like-wrap${likeClass}" aria-label="Нравится">
            <img class="product-card__like-icon" src="/images/heart.svg" width="20" height="18" alt="" aria-hidden="true">
            <span class="product-card__like-count">${model.likes}</span>
          </button>
          <a class="product-card__link-calc" href="/calc" target="_blank" rel="noopener">Рассчитать стоимость <svg class="product-card__link-calc-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M8.66595 5.97943C8.66644 6.06437 8.65016 6.14858 8.61804 6.22721C8.58592 6.30585 8.5386 6.37737 8.47878 6.43768L4.6063 10.3102C4.48476 10.4317 4.31993 10.5 4.14805 10.5C3.97618 10.5 3.81134 10.4317 3.68981 10.3102C3.56828 10.1886 3.5 10.0238 3.5 9.85192C3.5 9.68004 3.56828 9.51521 3.68981 9.39367L7.1105 5.97943L3.69627 2.5652C3.59053 2.44173 3.53528 2.28291 3.54155 2.12047C3.54783 1.95804 3.61516 1.80395 3.73011 1.68901C3.84505 1.57406 3.99914 1.50673 4.16157 1.50045C4.32401 1.49418 4.48283 1.54943 4.6063 1.65516L8.47878 5.52764C8.59801 5.64786 8.66524 5.81012 8.66595 5.97943Z" fill="currentColor"/></svg></a>
        </div>`;
  }

  render(model) {
    const materials = model.materials;
    const activeIndex = model.activeMaterialIndex;
    const slidesHtml = this.renderSlides(model.slides);
    const materialsHtml = this.renderMaterials(materials, activeIndex);

    const likeClass = model.liked ? ' is-liked' : '';
    const actionsHtml = this.renderActions(model, likeClass);

    const html = `
  <article class="product-card" data-card-id="${escapeHtml(model.id)}">
    <div class="product-card__body">
      <div class="product-card__slider-wrap">
        <div class="product-card__slider swiper">
          <div class="swiper-wrapper">
            ${slidesHtml}
          </div>
          <div class="product-card__slider-nav swiper-button-prev" aria-label="Назад"></div>
          <div class="product-card__slider-nav swiper-button-next" aria-label="Вперёд"></div>
        </div>
        <div class="product-card__slider-desc" aria-hidden="true">
          <p class="product-card__slider-desc-text">${escapeHtml(model.description)}</p>
        </div>
        <button type="button" class="product-card__zoom" aria-label="Открыть галерею">
          <svg class="product-card__zoom-icon" viewBox="0 0 24 24">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
          </svg>
        </button>
      </div>
      <div class="product-card__slider-indicator">
        <div class="swiper-pagination"></div>
      </div>
      <div class="product-card__info">
        <p class="product-card__article"><span class="product-card__article-label">Артикул</span><span class="product-card__dash">—</span><span class="product-card__article-value">${escapeHtml(model.article)}</span></p>
        <h2 class="product-card__title">${escapeHtml(model.title)}</h2>
        <p class="product-card__materials-label">Варианты материалов</p>
        <div class="product-card__materials">
          ${materialsHtml}
        </div>
        <div class="product-card__price-block">
          <div class="product-card__price-content">
            <p class="product-card__price-label">Цена от</p>
            <p class="product-card__price-value">${escapeHtml(formatPrice(model.priceFrom))} Р</p>
            <p class="product-card__price-unit"><span class="product-card__price-unit-label">Погонный метр от</span><span class="product-card__dash product-card__price-unit-dash">—</span><span class="product-card__price-unit-value">${escapeHtml(formatPrice(model.priceUnit))} Р</span></p>
          </div>
          <a class="product-card__order" href="/card" target="_blank" rel="noopener">Заказать</a>
        </div>
        ${actionsHtml}
      </div>
    </div>
  </article>`;

    const wrap = document.createElement('div');
    wrap.innerHTML = html.trim();
    return wrap.firstElementChild;
  }

  updateMaterials(cardEl, model) {
    const materialsEl = cardEl.querySelector('.product-card__materials');
    if (!materialsEl) {
      return;
    }

    const materials = model.materials;
    const activeIndex = model.activeMaterialIndex;
    materialsEl.querySelectorAll('.product-card__material').forEach((btn, i) => {
      const material = materials[i];
      btn.classList.toggle('product-card__material_active', i === activeIndex);
      btn.dataset.materialId = material?.id || '';
    });
  }

  updateLikes(cardEl, likes, liked) {
    const wrap = cardEl.querySelector('.product-card__like-wrap');
    const countEl = cardEl.querySelector('.product-card__like-count');

    if (wrap) {
      wrap.classList.toggle('is-liked', liked);
    }

    if (countEl) {
      countEl.textContent = likes;
    }
  }
}
