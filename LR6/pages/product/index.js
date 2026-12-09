import {ProductComponent} from "../../components/product/index.js";
import {HeaderComponent} from "../../components/header/index.js";
import {CalculatorPage} from "../calculator/index.js";
import {MainPage} from "../main/index.js";
import {api} from "../../modules/api.js";
import {stockUrls} from "../../modules/stockUrls.js";
import {EditorPage} from "../editor/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = Number(id);
    }

    clickHome() {
        new MainPage(this.parent).render();
    }

    async deleteCard() {
        try {
            await api.delete(stockUrls.removeStockById(this.id));
            this.clickHome();
        } catch (error) {
            window.alert(error.message);
        }
    }

    renderData(data) {
        this.parent.innerHTML = "";
        new HeaderComponent(this.parent).render({
            onHome: this.clickHome.bind(this),
            onCalculator: () => new CalculatorPage(this.parent).render(),
            onAdd: () => new EditorPage(this.parent).open(),
            currentPage: "home",
        });
        this.parent.insertAdjacentHTML("beforeend", '<main class="detail-view" id="product-page"></main>');
        new ProductComponent(document.getElementById("product-page")).render(data);
        this.parent.insertAdjacentHTML("beforeend", '<footer class="footer">ЛР выполнена Гаммалом Дмитрием Михайловичем</footer>');

        document.getElementById("back-to-news")
            .addEventListener("click", this.clickHome.bind(this));
        document.getElementById("delete-detail-card")
            .addEventListener("click", this.deleteCard.bind(this));
        document.getElementById("edit-detail-card")
            .addEventListener("click", () => new EditorPage(this.parent, this.id).open());
    }

    async render() {
        try {
            const data = await api.get(stockUrls.getStockById(this.id));
            this.renderData(data);
        } catch (error) {
            window.alert(error.message);
            this.clickHome();
        }
    }
}
