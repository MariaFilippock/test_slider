/**
 * Контроллер страницы листинга: загрузка данных, создание и рендер карточки.
 */

import { ApiClient } from './api.js';
import { CardModel } from './model.js';
import { CardView } from './view.js';
import { CardController } from './controller.js';

const CARDS_PER_PAGE = 6;

export class CardsPageController {
  constructor(container) {
    this.container = container;
  }

  async render() {
    this.container.replaceChildren();

    try {
      const cardRequests = Array.from({ length: CARDS_PER_PAGE }, () => ApiClient.getCardData());
      const [materials, ...cardsData] = await Promise.all([
        ApiClient.getMaterials(),
        ...cardRequests
      ]);

      const view = new CardView();
      cardsData.forEach((cardData) => {
        const model = new CardModel({ ...cardData, materials });
        const controller = new CardController(model, view);
        controller.render(this.container);
      });
    } catch (error) {
      console.error('Не удалось загрузить карточки', error);
    }
  }
}
