class Api {
    async get(url) {
        return this.request("GET", url);
    }

    async post(url, data) {
        return this.request("POST", url, data);
    }

    async patch(url, data) {
        return this.request("PATCH", url, data);
    }

    async delete(url) {
        return this.request("DELETE", url);
    }

    async request(method, url, data = null) {
        const options = {method};
        if (data !== null) {
            options.headers = {"Content-Type": "application/json"};
            options.body = JSON.stringify(data);
        }

        const response = await fetch(url, options);
        let result = null;
        if (response.status !== 204) {
            const contentType = response.headers.get("content-type") || "";
            result = contentType.includes("application/json")
                ? await response.json()
                : await response.text();
        }

        if (!response.ok) {
            throw new Error(result?.error || `Ошибка запроса: ${response.status}`);
        }
        return result;
    }
}

export const api = new Api();
