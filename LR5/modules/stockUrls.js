class StockUrls {
    constructor() {
        this.baseUrl = "http://localhost:3000";
    }

    getStocks(title) {
        if (!title) {
            return `${this.baseUrl}/stocks`;
        }
        return `${this.baseUrl}/stocks?title=${encodeURIComponent(title)}`;
    }

    getStockById(id) {
        return `${this.baseUrl}/stocks/${id}`;
    }

    createStock() {
        return `${this.baseUrl}/stocks`;
    }

    removeStockById(id) {
        return `${this.baseUrl}/stocks/${id}`;
    }

    updateStockById(id) {
        return `${this.baseUrl}/stocks/${id}`;
    }
}

export const stockUrls = new StockUrls();
