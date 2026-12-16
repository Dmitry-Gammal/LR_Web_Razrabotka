import {ProductComponent} from "../../components/product/index.js";
import {HeaderComponent} from "../../components/header/index.js";
import {CalculatorPage} from "../calculator/index.js";
import {MainPage} from "../main/index.js";
import {newsCollection} from "../../data/news.js";
import {RacingCarViewer} from "../../components/model-viewer/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = Number(id);
        this.modelViewer = null;
    }

    getData() {
        return newsCollection.find((item) => item.id === this.id);
    }

    clickHome() {
        this.disposeModelViewer();
        new MainPage(this.parent).render();
    }

    clickCalculator() {
        this.disposeModelViewer();
        new CalculatorPage(this.parent).render();
    }

    disposeModelViewer() {
        this.modelViewer?.dispose();
        this.modelViewer = null;
    }

    deleteCard() {
        const index = newsCollection.findIndex((item) => item.id === this.id);
        if (index !== -1) {
            newsCollection.splice(index, 1);
        }
        this.clickHome();
    }

    render() {
        const data = this.getData();
        if (!data) {
            this.clickHome();
            return;
        }

        this.parent.innerHTML = "";
        new HeaderComponent(this.parent).render({
            onHome: this.clickHome.bind(this),
            onCalculator: this.clickCalculator.bind(this),
            currentPage: "home",
        });
        this.parent.insertAdjacentHTML("beforeend", '<main class="detail-view" id="product-page"></main>');
        new ProductComponent(document.getElementById("product-page")).render(data);
        this.modelViewer = new RacingCarViewer(document.getElementById("racing-car-viewer"));
        this.modelViewer.render();
        this.parent.insertAdjacentHTML("beforeend", '<footer class="footer">ЛР выполнена Гаммалом Дмитрием Михайловичем</footer>');

        document.getElementById("back-to-news")
            .addEventListener("click", this.clickHome.bind(this));
        document.getElementById("delete-detail-card")
            .addEventListener("click", this.deleteCard.bind(this));
    }
}
