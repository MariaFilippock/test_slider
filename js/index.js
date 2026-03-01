/**
 * Точка входа: инициализация страницы листинга.
 */

import { CardsPageController } from './cards-page-controller.js';

const container = document.getElementById('listing-cards');
if (!container) throw new Error('Контейнер #listing-cards не найден');

const pageController = new CardsPageController(container);

pageController.render().then(r => console.log('Страница инициализирована'));
