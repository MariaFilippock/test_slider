/**
 * ApiClient — имитация запросов к серверу (мок данные + задержка).
 */

const _delay = 400;

function fakeDelay() {
  return new Promise((resolve) => setTimeout(resolve, _delay));
}

export const ApiClient = {
  getCardData() {
    return fakeDelay().then(() => ({
      id: 'card-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9),
      article: '4607',
      title: 'Угловая бежевая кухня на заказ с матовыми фасадами в современном стиле',
      description: 'Описание товара при наведении. Угловая кухня изготавливается по индивидуальным размерам с учётом планировки вашей комнаты.',
      priceFrom: '515 700',
      priceUnit: '30 000',
      likes: 57,
      liked: false,
      slides: [
        { src: 'images/good_1.png', alt: 'Кухня вид 1' },
        { src: 'images/good_2.jpg', alt: 'Кухня вид 2' },
        { src: 'images/good_3.jpg', alt: 'Кухня вид 3' },
        { src: 'images/good_1.png', alt: 'Кухня вид 4' },
        { src: 'images/good_2.jpg', alt: 'Кухня вид 5' },
        { src: 'images/good_3.jpg', alt: 'Кухня вид 6' }
      ]
    }));
  },

  getMaterials() {
    return fakeDelay().then(() => [
      { id: 'pvh', name: 'ПВХ' },
      { id: 'emal', name: 'Эмаль' },
      { id: 'plastic', name: 'Пластик' },
      { id: 'massiv', name: 'Массив' }
    ]);
  },

  toggleLike(cardId, currentLikes, currentLiked) {
    return fakeDelay().then(() => {
      const liked = !currentLiked;
      let likes = liked ? currentLikes + 1 : currentLikes - 1;
      if (likes < 0) likes = 0;
      return { likes, liked };
    });
  }
};
