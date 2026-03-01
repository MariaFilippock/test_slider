/**
 * Model — данные одной мини-карточки товара (MVC).
 */

export class CardModel {
  constructor(data) {
    this.id = data.id;
    this.article = data.article;
    this.title = data.title;
    this.description = data.description;
    this.priceFrom = data.priceFrom;
    this.priceUnit = data.priceUnit;
    this.likes = data.likes;
    this.liked = data.liked;
    this.slides = data.slides || [];
    this.materials = data.materials || [];
    this.activeMaterialIndex = 0;
  }

  setActiveMaterialById(materialId) {
    const index = this.materials.findIndex((material) => material.id === materialId);
    if (index < 0) return false;

    this.activeMaterialIndex = index;
    return true;
  }

  setLikes(likes, liked) {
    this.likes = likes;
    this.liked = liked;
  }
}
