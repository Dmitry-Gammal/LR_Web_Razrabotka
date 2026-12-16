export class ProductComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        return `
            <article class="detail-card">
                <img class="detail-card__image" src="${data.src}" alt="${data.title}">
                <div class="detail-card__body">
                    <span class="detail-card__meta">${data.category} · ${data.date}</span>
                    <h1>${data.title}</h1>
                    <p>${data.text}</p>
                    <div class="detail-card__actions">
                        <button id="back-to-news" type="button">К списку новостей</button>
                        <button id="delete-detail-card" class="delete-detail" data-id="${data.id}" type="button">Удалить новость</button>
                    </div>
                </div>
            </article>
            <section class="racing-car-viewer" id="racing-car-viewer" aria-labelledby="racing-car-viewer-title">
                <div class="racing-car-viewer__heading">
                    <span class="racing-car-viewer__eyebrow">McLaren Racing · 3D</span>
                    <h2 id="racing-car-viewer-title">Рассмотрите болид со всех сторон</h2>
                    <p>Вращайте модель мышью или выберите нужный ракурс.</p>
                </div>
                <div class="racing-car-viewer__canvas" aria-label="Вращаемая 3D-модель гоночного автомобиля">
                    <p class="racing-car-viewer__status" role="status" aria-live="polite">Загружаем 3D-модель...</p>
                </div>
                <div class="racing-car-viewer__controls" aria-label="Управление 3D-моделью">
                    <button type="button" data-view="front">Спереди</button>
                    <button type="button" data-view="back">Сзади</button>
                    <button type="button" data-view="left">Слева</button>
                    <button type="button" data-view="right">Справа</button>
                    <button type="button" data-zoom="in" aria-label="Приблизить модель">+</button>
                    <button type="button" data-zoom="out" aria-label="Отдалить модель">−</button>
                </div>
                <p class="racing-car-viewer__credit">3D-модель: Racing car by scaranto</p>
            </section>
        `;
    }

    render(data) {
        this.parent.insertAdjacentHTML("beforeend", this.getHTML(data));
    }
}
