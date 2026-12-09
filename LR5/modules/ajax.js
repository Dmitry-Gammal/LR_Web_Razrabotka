export class Ajax {
    get(url, callback) {
        this.request("GET", url, null, callback);
    }

    post(url, data, callback) {
        this.request("POST", url, data, callback);
    }

    patch(url, data, callback) {
        this.request("PATCH", url, data, callback);
    }

    delete(url, callback) {
        this.request("DELETE", url, null, callback);
    }

    request(method, url, data, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open(method, url);
        if (data !== null) {
            xhr.setRequestHeader("Content-Type", "application/json");
        }
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) {
                let response = null;
                if (xhr.responseText) {
                    try {
                        response = JSON.parse(xhr.responseText);
                    } catch {
                        response = null;
                    }
                }
                callback(response, xhr.status);
            }
        };
        xhr.onerror = () => callback(null, 0);
        xhr.send(data === null ? null : JSON.stringify(data));
    }
}

export const ajax = new Ajax();
