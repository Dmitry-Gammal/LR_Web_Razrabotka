import {ProductComponent} from "../../components/product/index.js";
import {HeaderComponent} from "../../components/header/index.js";
import {CalculatorPage} from "../calculator/index.js";
import {MainPage} from "../main/index.js";
import {ajax} from "../../modules/ajax.js";
import {stockUrls} from "../../modules/stockUrls.js";
import {EditorPage} from "../editor/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = Number(id);
    }

    getData() {
        ajax.get(stockUrls.getStockById(this.id), (data, status) => {
            if (status === 200) {
                this.renderData(data);
            } else {
                this.clickHome();
            }
        });
    }

    clickHome() {
        new MainPage(this.parent).render();
    }

    deleteCard() {
        ajax.delete(stockUrls.removeStockById(this.id), (data, status) => {
            if (status === 204) {
                this.clickHome();
            }
        });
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

    render() {
        this.getData();
    }
}
