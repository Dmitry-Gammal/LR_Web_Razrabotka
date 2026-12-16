import {diff, sort} from "../../modules/newsTools.js";

export class NewsAnalysisComponent {
    constructor(parent, newsCollection) {
        this.parent = parent;
        this.newsCollection = newsCollection;
    }

    getOptions() {
        return this.newsCollection.map((newsItem) => `
            <option value="${newsItem.id}">${newsItem.title}</option>
        `).join("");
    }

    getHTML() {
        const newsOptions = this.getOptions();

        return `
            <section class="news-analysis__panel">
                <h2 class="section-title">Анализ новостей</h2>
                <div class="news-analysis__grid">
                    <div class="news-analysis__tool">
                        <h3>Слова, которых нет во второй новости</h3>
                        <label>
                            Первая новость
                            <select id="first-news-select">${newsOptions}</select>
                        </label>
                        <label>
                            Вторая новость
                            <select id="second-news-select">${newsOptions}</select>
                        </label>
                        <button id="compare-news-button" class="copy-card-button" type="button">Сравнить слова</button>
                        <p id="news-diff-result" class="news-analysis__result" aria-live="polite">
                            Выберите новости и нажмите «Сравнить слова».
                        </p>
                    </div>
                    <div class="news-analysis__tool">
                        <h3>Сортировка заголовка</h3>
                        <label>
                            Новость
                            <select id="sort-news-select">${newsOptions}</select>
                        </label>
                        <button id="sort-news-button" class="copy-card-button" type="button">Сортировать заголовок</button>
                        <p id="news-sort-result" class="news-analysis__result" aria-live="polite">
                            Буквы в словах и слова в заголовке будут отсортированы по алфавиту.
                        </p>
                    </div>
                </div>
            </section>
        `;
    }

    getNewsWords(newsItem) {
        return `${newsItem.title} ${newsItem.text}`
            .match(/[\p{L}\p{N}]+/gu)
            ?.map((newsWord) => newsWord.toLocaleLowerCase("ru")) ?? [];
    }

    compareNewsWords() {
        const firstNewsId = Number(document.getElementById("first-news-select").value);
        const secondNewsId = Number(document.getElementById("second-news-select").value);
        const firstNews = this.newsCollection.find((newsItem) => newsItem.id === firstNewsId);
        const secondNews = this.newsCollection.find((newsItem) => newsItem.id === secondNewsId);
        const result = document.getElementById("news-diff-result");

        if (!firstNews || !secondNews) {
            result.textContent = "Для сравнения нужны две новости.";
            return;
        }

        const differentWords = diff(this.getNewsWords(firstNews), this.getNewsWords(secondNews));
        result.textContent = differentWords.length
            ? differentWords.join(", ")
            : "В первой новости нет слов, отсутствующих во второй.";
    }

    sortNewsTitle() {
        const newsId = Number(document.getElementById("sort-news-select").value);
        const selectedNews = this.newsCollection.find((newsItem) => newsItem.id === newsId);
        const result = document.getElementById("news-sort-result");

        result.textContent = selectedNews
            ? sort(selectedNews.title)
            : "Сначала добавьте новость с заголовком.";
    }

    render() {
        this.parent.innerHTML = this.getHTML();
        document.getElementById("compare-news-button")
            .addEventListener("click", this.compareNewsWords.bind(this));
        document.getElementById("sort-news-button")
            .addEventListener("click", this.sortNewsTitle.bind(this));
    }
}
