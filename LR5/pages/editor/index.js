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
                    <form id="stock-editor">
                        <label>
                            Название
                            <input id="stock-title" name="title" required value="${data?.title ?? ""}">
                        </label>
                        <label>
                            Описание
                            <textarea id="stock-text" name="text" required rows="5">${data?.text ?? ""}</textarea>
                        </label>
                        <label>
                            URL изображения
                            <input id="stock-src" name="src" type="url" required value="${data?.src ?? ""}">
                        </label>
                        <p id="editor-status" class="editor-status" aria-live="polite"></p>
                        <div class="detail-card__actions">
                            <button id="save-stock" type="submit">${data ? "Сохранить" : "Добавить"}</button>
                            <button id="cancel-editor" type="button" class="delete-detail">Отмена</button>
                        </div>
                    </form>
                </section>
            </main>
            <footer class="footer">ЛР выполнена Гаммалом Дмитрием Михайловичем</footer>
        `;
    }

    showStatus(message, isError = false) {
        const status = document.getElementById("editor-status");
        status.textContent = message;
        status.className = `editor-status ${isError ? "error" : "success"}`;
    }

    save(event) {
        event.preventDefault();
        const payload = {
            title: document.getElementById("stock-title").value.trim(),
            text: document.getElementById("stock-text").value.trim(),
            src: document.getElementById("stock-src").value.trim(),
        };

        if (!payload.title || !payload.text || !payload.src) {
            this.showStatus("Заполните все поля.", true);
            return;
        }

        const done = (data, status) => {
            if (status >= 200 && status < 300) {
                new MainPage(this.parent).render();
            } else {
                this.showStatus(data?.error || "Не удалось сохранить карточку.", true);
            }
        };

        if (this.id === null) {
            ajax.post(stockUrls.createStock(), payload, done);
        } else {
            ajax.patch(stockUrls.updateStockById(this.id), payload, done);
        }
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

        document.getElementById("stock-editor").addEventListener("submit", this.save.bind(this));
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
