import {HeaderComponent} from "../../components/header/index.js";
import {MainPage} from "../main/index.js";
import {CalculatorPage} from "../calculator/index.js";
import {ajax} from "../../modules/ajax.js";
import {stockUrls} from "../../modules/stockUrls.js";

export class EditorPage {
    constructor(parent, id = null) {
        this.parent = parent;
        this.id = id === null ? null : Number(id);
    }

    getHTML(data = null) {
        return `
            <main class="detail-view" id="editor-page">
                <section class="editor-card">
                    <h1>${data ? "Редактировать новость" : "Добавить новость"}</h1>
                    <div class="editor-form">
                        <label>
                            Название
                            <input id="stock-title" name="title" value="${data?.title ?? ""}">
                        </label>
                        <label>
                            Описание
                            <textarea id="stock-text" name="text" rows="5">${data?.text ?? ""}</textarea>
                        </label>
                        <label>
                            URL изображения
                            <input id="stock-src" name="src" type="url" value="${data?.src ?? ""}">
                        </label>
                        <div class="detail-card__actions">
                            <button id="cancel-editor" type="button" class="delete-detail">Отмена</button>
                        </div>
                    </div>
                </section>
            </main>
            <footer class="footer">ЛР выполнена Гаммалом Дмитрием Михайловичем</footer>
        `;
    }

    render(data = null) {
        this.parent.innerHTML = "";
        new HeaderComponent(this.parent).render({
            onHome: () => new MainPage(this.parent).render(),
            onCalculator: () => new CalculatorPage(this.parent).render(),
            onAdd: () => new EditorPage(this.parent).render(),
            currentPage: "home",
        });
        this.parent.insertAdjacentHTML("beforeend", this.getHTML(data));

        document.getElementById("cancel-editor").addEventListener("click", () => {
            new MainPage(this.parent).render();
        });
    }

    loadAndRender() {
        ajax.get(stockUrls.getStockById(this.id), (data, status) => {
            if (status === 200) {
                this.render(data);
            } else {
                new MainPage(this.parent).render();
            }
        });
    }

    open() {
        if (this.id === null) {
            this.render();
        } else {
            this.loadAndRender();
        }
    }
}
