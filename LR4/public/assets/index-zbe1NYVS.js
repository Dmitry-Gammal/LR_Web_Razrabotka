(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{constructor(e){this.parent=e}getHTML(e){return`
            <article class="news-card h-100">
                <div class="news-num">${String(e.id).padStart(2,`0`)}</div>
                <p class="news-text" id="open-card-${e.id}" data-id="${e.id}" tabindex="0" role="button">
                    ${e.title}: ${e.text}
                </p>
                <div class="news-card__actions">
                    <button id="detail-card-${e.id}" data-id="${e.id}" type="button">Подробнее</button>
                    <button id="edit-card-${e.id}" data-id="${e.id}" type="button">Редактировать</button>
                    <button id="delete-card-${e.id}" data-id="${e.id}" type="button">Удалить</button>
                </div>
                <div class="stripes"></div>
            </article>
        `}addListeners(e,t,n,r){let i=n=>{n.currentTarget.dataset.id=e.id,t(n)};document.getElementById(`open-card-${e.id}`).addEventListener(`click`,i),document.getElementById(`open-card-${e.id}`).addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),i(e))}),document.getElementById(`detail-card-${e.id}`).addEventListener(`click`,t),document.getElementById(`delete-card-${e.id}`).addEventListener(`click`,n),document.getElementById(`edit-card-${e.id}`).addEventListener(`click`,r)}render(e,t,n,r){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(e)),this.addListeners(e,t,n,r)}},t=class{constructor(e){this.parent=e}getHTML(){return`
            <header class="site-header d-flex align-items-center justify-content-between">
                <div class="logo">
                    <span class="logo-mark">MCLAREN</span>
                    <span class="logo-sub">RACING</span>
                </div>
                <nav class="main-nav d-flex">
                    <button id="home-button" class="nav-link" type="button">Домой</button>
                    <button id="add-button" class="nav-link" type="button">Добавить новость</button>
                    <button id="calculator-button" class="nav-link" type="button">Калькулятор</button>
                    <a href="https://github.com/Dmitry-Gammal/LR_Web_Razrabotka"
                       target="_blank" rel="noopener noreferrer"
                       class="nav-link nav-link-repo">Репозиторий</a>
                </nav>
                <a href="#" class="racing-club">Racing Club</a>
            </header>
        `}render({onHome:e,onCalculator:t,onAdd:n,currentPage:r}){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML());let i=document.getElementById(`home-button`),a=document.getElementById(`calculator-button`),o=document.getElementById(`add-button`);i.classList.toggle(`active`,r===`home`),a.classList.toggle(`active`,r===`calculator`),i.addEventListener(`click`,e),a.addEventListener(`click`,t),o.addEventListener(`click`,n||(()=>{}))}},n=class{constructor(e){this.parent=e}getHTML(e){let t=[e.category,e.date].filter(Boolean).join(` · `);return`
            <article class="detail-card d-grid">
                <img src="${e.src}" alt="${e.title}">
                <div class="detail-card__body">
                    ${t?`<span class="detail-card__meta">${t}</span>`:``}
                    <h1>${e.title}</h1>
                    <p>${e.text}</p>
                    <div class="detail-card__actions">
                        <button id="back-to-news" type="button">К списку новостей</button>
                        <button id="edit-detail-card" type="button">Редактировать</button>
                        <button id="delete-detail-card" class="delete-detail" data-id="${e.id}" type="button">Удалить новость</button>
                    </div>
                </div>
            </article>
        `}render(e){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(e))}},r=class{constructor(e){this.parent=e,this.currentValue=`0`,this.firstOperand=null,this.operator=null,this.waitForSecond=!1,this.maxDigits=12}getHTML(){return`
            <section class="tab-content active">
                <div class="calculator d-inline-block text-center">
                    <div id="result" class="result">0</div>
                    <div>
                        <div>
                            <button id="btn_op_clear" class="my-btn secondary">C</button>
                            <button id="btn_op_sign" class="my-btn secondary">+/-</button>
                            <button id="btn_op_percent" class="my-btn secondary">%</button>
                            <button id="btn_op_plus" class="my-btn primary">+</button>
                            <button id="btn_op_square" class="my-btn primary">x²</button>
                        </div>
                        <div>
                            <button id="btn_digit_7" class="my-btn">7</button>
                            <button id="btn_digit_8" class="my-btn">8</button>
                            <button id="btn_digit_9" class="my-btn">9</button>
                            <button id="btn_op_div" class="my-btn primary">/</button>
                        </div>
                        <div>
                            <button id="btn_digit_4" class="my-btn">4</button>
                            <button id="btn_digit_5" class="my-btn">5</button>
                            <button id="btn_digit_6" class="my-btn">6</button>
                            <button id="btn_op_mult" class="my-btn primary">x</button>
                        </div>
                        <div>
                            <button id="btn_digit_1" class="my-btn">1</button>
                            <button id="btn_digit_2" class="my-btn">2</button>
                            <button id="btn_digit_3" class="my-btn">3</button>
                            <button id="btn_op_minus" class="my-btn primary">-</button>
                        </div>
                        <div>
                            <button id="btn_digit_0" class="my-btn">0</button>
                            <button id="btn_digit_dot" class="my-btn">.</button>
                            <button id="btn_op_equal" class="my-btn primary execute">=</button>
                        </div>
                    </div>
                </div>
            </section>
            <footer class="footer">ЛР выполнена Гаммалом Дмитрием Михайловичем</footer>
        `}updateScreen(){let e=this.currentValue;e.length>this.maxDigits+2&&(e=`…${e.slice(-(this.maxDigits+1))}`),document.getElementById(`result`).textContent=e}inputDigit(e){if(this.waitForSecond)this.currentValue=e,this.waitForSecond=!1;else{if(this.currentValue.replace(/[^0-9]/g,``).length>=this.maxDigits)return;this.currentValue=this.currentValue===`0`?e:this.currentValue+e}this.updateScreen()}inputDot(){if(this.waitForSecond)this.currentValue=`0.`,this.waitForSecond=!1;else if(!this.currentValue.includes(`.`)){if(this.currentValue.replace(/[^0-9]/g,``).length>=this.maxDigits)return;this.currentValue+=`.`}this.updateScreen()}clearAll(){this.currentValue=`0`,this.firstOperand=null,this.operator=null,this.waitForSecond=!1,this.updateScreen()}calculate(e,t,n){switch(n){case`+`:return e+t;case`-`:return e-t;case`x`:return e*t;case`/`:return t===0?`Ошибка`:Number((e/t).toFixed(10));default:return t}}handleOperator(e){let t=parseFloat(this.currentValue);if(this.operator&&!this.waitForSecond){let e=this.calculate(this.firstOperand,t,this.operator);this.currentValue=e.toString(),this.firstOperand=e}else this.firstOperand=t;this.operator=e,this.waitForSecond=!0,this.updateScreen()}handleEqual(){if(this.operator===null)return;let e=parseFloat(this.currentValue),t=this.calculate(this.firstOperand,e,this.operator);this.currentValue=t.toString(),this.firstOperand=null,this.operator=null,this.waitForSecond=!1,this.updateScreen()}handleButton(e){let t=e.id;if(t.startsWith(`btn_digit_`))e.textContent===`.`?this.inputDot():this.inputDigit(e.textContent);else if(t===`btn_op_clear`)this.clearAll();else if(t===`btn_op_sign`)this.currentValue=(parseFloat(this.currentValue)*-1).toString(),this.updateScreen();else if(t===`btn_op_percent`)this.currentValue=(parseFloat(this.currentValue)/100).toString(),this.updateScreen();else if(t===`btn_op_square`){let e=parseFloat(this.currentValue);this.currentValue=(e*e).toString(),this.updateScreen()}else t===`btn_op_equal`?this.handleEqual():[`btn_op_plus`,`btn_op_minus`,`btn_op_mult`,`btn_op_div`].includes(t)&&this.handleOperator(e.textContent)}render(){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),document.querySelectorAll(`.my-btn`).forEach(e=>{e.addEventListener(`click`,()=>this.handleButton(e))}),this.updateScreen()}},i=class{constructor(e){this.parent=e}render(){this.parent.innerHTML=``,new t(this.parent).render({onHome:()=>new l(this.parent).render(),onCalculator:this.render.bind(this),currentPage:`calculator`}),new r(this.parent).render()}},a=new class{async get(e){return this.request(`GET`,e)}async post(e,t){return this.request(`POST`,e,t)}async patch(e,t){return this.request(`PATCH`,e,t)}async delete(e){return this.request(`DELETE`,e)}async request(e,t,n=null){let r={method:e};n!==null&&(r.headers={"Content-Type":`application/json`},r.body=JSON.stringify(n));let i=await fetch(t,r),a=null;if(i.status!==204&&(a=(i.headers.get(`content-type`)||``).includes(`application/json`)?await i.json():await i.text()),!i.ok)throw Error(a?.error||`Ошибка запроса: ${i.status}`);return a}},o=new class{constructor(){this.baseUrl=``}getStocks(e){return e?`${this.baseUrl}/stocks?title=${encodeURIComponent(e)}`:`${this.baseUrl}/stocks`}getStockById(e){return`${this.baseUrl}/stocks/${e}`}createStock(){return`${this.baseUrl}/stocks`}removeStockById(e){return`${this.baseUrl}/stocks/${e}`}updateStockById(e){return`${this.baseUrl}/stocks/${e}`}},s=class e{constructor(e,t=null){this.parent=e,this.id=t===null?null:Number(t)}getHTML(e=null){return`
            <main class="detail-view" id="editor-page">
                <section class="editor-card">
                    <h1>${e?`Редактировать новость`:`Добавить новость`}</h1>
                    <form id="stock-editor">
                        <label>
                            Название
                            <input id="stock-title" name="title" required value="${e?.title??``}">
                        </label>
                        <label>
                            Описание
                            <textarea id="stock-text" name="text" required rows="5">${e?.text??``}</textarea>
                        </label>
                        <label>
                            URL изображения
                            <input id="stock-src" name="src" type="url" required value="${e?.src??``}">
                        </label>
                        <p id="editor-status" class="editor-status" aria-live="polite"></p>
                        <div class="detail-card__actions">
                            <button id="save-stock" type="submit">${e?`Сохранить`:`Добавить`}</button>
                            <button id="cancel-editor" type="button" class="delete-detail">Отмена</button>
                        </div>
                    </form>
                </section>
            </main>
            <footer class="footer">ЛР выполнена Гаммалом Дмитрием Михайловичем</footer>
        `}showStatus(e,t=!1){let n=document.getElementById(`editor-status`);n.textContent=e,n.className=`editor-status ${t?`error`:`success`}`}async save(e){e.preventDefault();let t={title:document.getElementById(`stock-title`).value.trim(),text:document.getElementById(`stock-text`).value.trim(),src:document.getElementById(`stock-src`).value.trim()};if(!t.title||!t.text||!t.src)this.showStatus(`Заполните все поля.`,!0);else try{this.id===null?await a.post(o.createStock(),t):await a.patch(o.updateStockById(this.id),t),new l(this.parent).render()}catch(e){this.showStatus(e.message||`Не удалось сохранить карточку.`,!0)}}render(n=null){this.parent.innerHTML=``,new t(this.parent).render({onHome:()=>new l(this.parent).render(),onCalculator:()=>new i(this.parent).render(),onAdd:()=>new e(this.parent).render(),currentPage:`home`}),this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(n)),document.getElementById(`stock-editor`).addEventListener(`submit`,this.save.bind(this)),document.getElementById(`cancel-editor`).addEventListener(`click`,()=>{new l(this.parent).render()})}async loadAndRender(){try{let e=await a.get(o.getStockById(this.id));this.render(e)}catch(e){window.alert(e.message),new l(this.parent).render()}}open(){this.id===null?this.render():this.loadAndRender()}},c=class{constructor(e,t){this.parent=e,this.id=Number(t)}clickHome(){new l(this.parent).render()}async deleteCard(){try{await a.delete(o.removeStockById(this.id)),this.clickHome()}catch(e){window.alert(e.message)}}renderData(e){this.parent.innerHTML=``,new t(this.parent).render({onHome:this.clickHome.bind(this),onCalculator:()=>new i(this.parent).render(),onAdd:()=>new s(this.parent).open(),currentPage:`home`}),this.parent.insertAdjacentHTML(`beforeend`,`<main class="detail-view" id="product-page"></main>`),new n(document.getElementById(`product-page`)).render(e),this.parent.insertAdjacentHTML(`beforeend`,`<footer class="footer">ЛР выполнена Гаммалом Дмитрием Михайловичем</footer>`),document.getElementById(`back-to-news`).addEventListener(`click`,this.clickHome.bind(this)),document.getElementById(`delete-detail-card`).addEventListener(`click`,this.deleteCard.bind(this)),document.getElementById(`edit-detail-card`).addEventListener(`click`,()=>new s(this.parent,this.id).open())}async render(){try{let e=await a.get(o.getStockById(this.id));this.renderData(e)}catch(e){window.alert(e.message),this.clickHome()}}},l=class{constructor(e){this.parent=e}get pageRoot(){return document.getElementById(`main-page`)}getHTML(){return`
            <section class="tab-content active">
                <div class="hero">
                    <img src="" alt="McLaren Racing">
                    <div class="hero-overlay">
                        <p class="hero-label">
                            <span class="label-mark">🏁</span> MCLAREN <span class="orange">NEWS</span>
                        </p>
                        <h1 class="hero-title">
                            НОВОСТИ КОМАНДЫ<br>
                            <span class="muted">McLAREN RACING</span> <span class="arrow">↗</span>
                        </h1>
                        <p class="hero-subtext">Новости McLaren Racing. Все новости команды McLaren в одном месте.</p>
                    </div>
                    <div class="hero-arrows">
                        <button class="arrow-btn" type="button" aria-label="Предыдущая новость">‹</button>
                        <button class="arrow-btn orange-btn" type="button" aria-label="Следующая новость">›</button>
                    </div>
                </div>

                <div class="news-tools d-flex align-items-center justify-content-end">
                    <input id="news-search" type="search" placeholder="Поиск новостей" aria-label="Поиск новостей">
                    <button id="copy-first-card" class="copy-card-button" type="button">
                        + Добавить новость
                    </button>
                </div>

                <div id="main-page" class="news-grid"></div>

                <div class="bottom-row">
                    <div class="drivers">
                        <h3 class="section-title">Выбери любимого пилота</h3>
                        <div class="driver-photos">
                            <div class="driver" data-driver="piastri">
                                <img src="https://i.pinimg.com/736x/6c/82/40/6c824023cdb0a79410c023257b0f82da.jpg" alt="Оскар Пиастри">
                                <p>Оскар Пиастри <span class="num">#81</span></p>
                            </div>
                            <div class="driver" data-driver="norris">
                                <img src="https://photobooth.cdn.sports.ru/preset/wysiwyg/1/5c/64357747048258a95f861ad62c4e7.jpeg?f=webp&q=90&s=2x&w=730" alt="Ландо Норрис">
                                <p>Ландо Норрис <span class="num">#4</span></p>
                            </div>
                        </div>
                        <div class="vote-result" id="vote-result">
                            <p class="vote-title">Распределение голосов</p>
                            <div class="vote-bar">
                                <div class="vote-left"><span>Пиастри</span><span class="percent">50%</span></div>
                                <div class="vote-right"><span class="percent">50%</span><span>Норрис</span></div>
                            </div>
                        </div>
                    </div>
                    <div class="next-gp">
                        <p class="gp-label">Следующий этап</p>
                        <p class="gp-dates">23–25<br>ОКТЯБРЯ</p>
                        <p class="gp-name">United States<br>Grand Prix</p>
                        <p class="gp-location">US Circuit of the Americas, Остин</p>
                        <div class="stripes small"></div>
                    </div>
                </div>
            </section>
            <footer class="footer">ЛР выполнена Гаммалом Дмитрием Михайловичем</footer>
        `}clickCard(e){let t=Number(e.currentTarget.dataset.id);new c(this.parent,t).render()}copyFirstCard(){new s(this.parent).open()}async deleteCard(e){let t=Number(e.currentTarget.dataset.id);try{await a.delete(o.removeStockById(t)),await this.loadCards()}catch(e){window.alert(e.message)}}editCard(e){let t=Number(e.currentTarget.dataset.id);new s(this.parent,t).open()}renderCards(t){if(this.pageRoot.innerHTML=``,!t||t.length===0){this.pageRoot.insertAdjacentHTML(`beforeend`,`<div class="empty-news">Новости не найдены</div>`);return}t.forEach(t=>{new e(this.pageRoot).render(t,this.clickCard.bind(this),this.deleteCard.bind(this),this.editCard.bind(this))});let n=document.querySelector(`.hero img`),r=document.querySelector(`.hero-subtext`);n&&t[0]&&(n.src=t[0].src,n.alt=t[0].title,r.textContent=`${t[0].title}. ${t[0].text}`)}async loadCards(){let e=document.getElementById(`news-search`)?.value.trim()??``;try{let t=await a.get(o.getStocks(e));if(!Array.isArray(t))throw Error(`Сервер вернул некорректный список новостей.`);this.renderCards(t)}catch(e){this.pageRoot.innerHTML=``;let t=document.createElement(`div`);t.className=`empty-news`,t.textContent=e.message||`Ошибка загрузки новостей`,this.pageRoot.append(t)}}addListeners(){document.getElementById(`copy-first-card`).addEventListener(`click`,this.copyFirstCard.bind(this)),document.getElementById(`news-search`).addEventListener(`input`,this.loadCards.bind(this)),document.querySelectorAll(`.driver`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelectorAll(`.driver`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),document.getElementById(`vote-result`).classList.add(`visible`)})})}render(){this.parent.innerHTML=``,new t(this.parent).render({onHome:this.render.bind(this),onCalculator:()=>new i(this.parent).render(),onAdd:()=>new s(this.parent).open(),currentPage:`home`}),this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.addListeners(),this.loadCards()}};new l(document.getElementById(`root`)).render();