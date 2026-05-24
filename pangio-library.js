export const Fetch = {
    /**
     * @param {String} url
     * @returns {Promise<Response>}
     */
    async get(url) {
        return this.execute(url, 'GET');
    },

    /**
     * @param {String} url
     * @param {Object} payload
     * @returns {Promise<Response>}
     */
    async put(url, payload) {
        return this.execute(url, 'PUT', payload);
    },

    /**
     * @param {String} url
     * @param {Object} payload
     * @returns {Promise<Response>}
     */
    async post(url, payload) {
        return this.execute(url, 'POST', payload);
    },

    /**
     * @param {String} url
     * @param {String} method
     * @param {Object} payload
     * @returns {Promise<Response>}
     */
    async execute(url, method, payload = {}) {
        const options = {
            method: method,
            headers: { "Content-Type": "application/json" }
        };

        if (method === 'PUT' || method === 'POST') {
            options.body = Transform.enforceJSON(payload);
        }

        try {
            return await fetch(url, options);
        }
        catch (error) {
            throw new Error(error);
        }
    }
};

export const Transform = {
    /**
     * @param {*} value
     * @returns {string}
     */
    enforceJSON(value) {
        try {
            return JSON.stringify(value);
        }
        catch (error) {
            console.error("[Transform::enforceJSON()]", error);

            return "{}";
        }
    }
};

export const UI = {
    /**
     * @param {String} type
     * @param {String} message
     * @param {Number} displayTime
     * @returns {Promise<void>}
     */
    async notification(type, message, displayTime = 2500) {
        const old = $('.notification');

        const element = $(`
            <div class="notification ${type}-notification">
                <p>${message}</p>
            </div>
        `);

        old.stop(true, true).fadeOut(200, function () {
            $(this).remove();
        });

        $('body').append(element);

        await new Promise(resolve => requestAnimationFrame(resolve));

        element.hide().fadeIn(250);

        setTimeout(() => {
            element.fadeOut(200, function () {
                $(this).remove();
            });
        }, displayTime);
    },

    /**
     * @param {String} text
     * @returns {Promise<void>}
     */
    async showLoading(text = '') {
        const existing = $('.loading-overlay');

        existing.stop(true, true).fadeOut(200, function () {
            $(this).remove();
        });

        const element = $(`
            <div class="loading-overlay">
                <div class="loading-circle"></div>
                <span class="loading-text">${text}</span>
            </div>
        `);

        $('body').append(element);

        await new Promise(resolve => requestAnimationFrame(resolve));

        element.hide().fadeIn(200);
    },

    /**
     * @returns {Promise<void>}
     */
    async hideLoading() {
        const existing = $('.loading-overlay');

        existing.stop(true, true).fadeOut(200, function () {
            $(this).remove();
        });
    }
};