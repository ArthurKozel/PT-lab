'use strict';

const STORAGE_KEY = 'remont_ais_orders_v1';
const USER_STORAGE_KEY = 'remont_ais_user_v1';

const STATUS_LABELS = {
    'queued': 'Поставлен в очередь',
    'paid': 'Оплачен',
    'completed': 'Выполнен'
};

const PAYMENT_LABELS = {
    'cash': 'Наличные мастеру',
    'portable-kassa': 'Переносная касса',
    'bank-transfer': 'Банковский перевод'
};

class Order {
    constructor({
        id,
        description,
        createdAt,
        author,
        photoLink = '',
        address,
        area,
        workType,
        materialsNote = '',
        price,
        status = 'queued',
        paymentMethod = 'cash'
    }) {
        this.id = String(id);
        this.description = description;
        this.createdAt = createdAt instanceof Date ? createdAt : new Date(createdAt);
        this.author = author;
        this.photoLink = photoLink;
        this.address = address;
        this.area = Number(area);
        this.workType = workType;
        this.materialsNote = materialsNote;
        this.price = Number(price);
        this.status = status;
        this.paymentMethod = paymentMethod;
    }
}

class Payment {
    payTheOrder(order) {
        throw new Error('Метод payTheOrder должен быть реализован в подклассе');
    }
}

class CashPayment extends Payment {
    payTheOrder(order) {
        console.log(`[CashPayment] Заказ №${order.id} оплачен наличными мастеру (${order.price} руб.).`);
        return true;
    }
}

class PortableCashRegisterPayment extends Payment {
    payTheOrder(order) {
        console.log(`[PortableCashRegisterPayment] Заказ №${order.id} оплачен через переносную кассу (${order.price} руб.).`);
        return true;
    }
}

class BankTransferPayment extends Payment {
    payTheOrder(order) {
        console.log(`[BankTransferPayment] Заказ №${order.id} оплачен банковским переводом (${order.price} руб.).`);
        return true;
    }
}

const initialOrders = [
    { id: '101', description: 'Заказ №101 — Косметический ремонт комнаты', createdAt: new Date('2026-10-12T10:30:00'), author: 'Иванов Иван', address: 'ул. Советская, д. 14, кв. 8', area: 24, workType: 'выравнивание стен, поклейка обоев, укладка ламината', materialsNote: 'Предварительный расчёт материалов выполнен', price: 1850, status: 'queued', paymentMethod: 'bank-transfer' },
    { id: '102', description: 'Заказ №102 — Капитальный ремонт кухни', createdAt: new Date('2026-09-28T14:15:00'), author: 'Петров Пётр', address: 'пр. Независимости, д. 45, кв. 19', area: 14, workType: 'электромонтаж, укладка плитки, монтаж потолка', materialsNote: 'Чек/счёт-фактура оформлены в системе', price: 3400, status: 'paid', paymentMethod: 'cash' },
    { id: '103', description: 'Заказ №103 — Ремонт ванной комнаты под ключ', createdAt: new Date('2026-10-01T09:00:00'), author: 'Сидорова Анна', address: 'ул. Ленина, д. 12, кв. 4', area: 6.5, workType: 'замена труб, гидроизоляция, укладка керамогранита', materialsNote: 'Материалы закуплены заказчиком самостоятельно', price: 2900, status: 'completed', paymentMethod: 'bank-transfer' },
    { id: '104', description: 'Заказ №104 — Отделка балкона и утепление', createdAt: new Date('2026-10-05T16:45:00'), author: 'Козлов Дмитрий', address: 'ул. Притыцкого, д. 28, кв. 14', area: 4.8, workType: 'утепление минватой, обшивка вагонкой, монтаж розеток', materialsNote: 'Предварительный расчёт готов', price: 1200, status: 'queued', paymentMethod: 'portable-kassa' },
    { id: '105', description: 'Заказ №105 — Поклейка обоев в спальне', createdAt: new Date('2026-10-08T11:20:00'), author: 'Иванов Иван', address: 'ул. Калиновского, д. 55, кв. 31', area: 18, workType: 'демонтаж старых обоев, грунтовка, поклейка обоев', materialsNote: 'Нужно 6 рулонов обоев и 2 пачки клея', price: 680, status: 'paid', paymentMethod: 'cash' },
    { id: '106', description: 'Заказ №106 — Укладка ламината в гостиной', createdAt: new Date('2026-09-19T13:10:00'), author: 'Новикова Елена', address: 'пр. Победителей, д. 73, кв. 102', area: 28, workType: 'выравнивание основания, укладка подложки и ламината', materialsNote: 'Расчёт подтверждён мастером', price: 950, status: 'completed', paymentMethod: 'bank-transfer' },
    { id: '107', description: 'Заказ №107 — Ремонт прихожей и коридора', createdAt: new Date('2026-10-14T15:00:00'), author: 'Морозов Алексей', address: 'ул. Якуба Коласа, д. 39, кв. 7', area: 11, workType: 'шпаклёвка стен, декоративная штукатурка', materialsNote: 'Ожидается осмотр мастера', price: 1450, status: 'queued', paymentMethod: 'portable-kassa' },
    { id: '108', description: 'Заказ №108 — Замена напольного покрытия на кухне', createdAt: new Date('2026-09-12T10:05:00'), author: 'Петров Пётр', address: 'ул. Сурганова, д. 21, кв. 64', area: 12, workType: 'демонтаж линолеума, стяжка, укладка кварц-винила', materialsNote: 'Оплата передана в кассу', price: 1100, status: 'paid', paymentMethod: 'cash' },
    { id: '109', description: 'Заказ №109 — Косметический ремонт детской', createdAt: new Date('2026-10-15T12:40:00'), author: 'Сидорова Анна', address: 'ул. Маяковского, д. 16, кв. 90', area: 16, workType: 'покраска стен экологичной краской, натяжной потолок', materialsNote: 'Предварительный расчёт краски выполнен', price: 1320, status: 'queued', paymentMethod: 'bank-transfer' },
    { id: '110', description: 'Заказ №110 — Ремонт санузла (раздельного)', createdAt: new Date('2026-08-30T09:30:00'), author: 'Козлов Дмитрий', address: 'ул. Богдановича, д. 118, кв. 5', area: 5.2, workType: 'облицовка плиткой, установка инсталляции', materialsNote: 'Работа сдана, акт подписан', price: 2500, status: 'completed', paymentMethod: 'cash' },
    { id: '111', description: 'Заказ №111 — Ремонт офисного кабинета', createdAt: new Date('2026-10-03T17:00:00'), author: 'Иванов Иван', address: 'ул. Немига, д. 3, оф. 412', area: 35, workType: 'монтаж гипсокартонных перегородок, покраска', materialsNote: 'Счёт-фактура выставлен на организацию', price: 4200, status: 'paid', paymentMethod: 'bank-transfer' },
    { id: '112', description: 'Заказ №112 — Ремонт кухни-гостиной в новостройке', createdAt: new Date('2026-10-16T11:00:00'), author: 'Новикова Елена', address: 'ул. Братская, д. 10, кв. 154', area: 32, workType: 'разводка электрики, штукатурка по маякам', materialsNote: 'Предварительная смета на согласовании', price: 5100, status: 'queued', paymentMethod: 'bank-transfer' },
    { id: '113', description: 'Заказ №113 — Установка межкомнатных дверей', createdAt: new Date('2026-09-22T14:50:00'), author: 'Морозов Алексей', address: 'ул. Лобанка, д. 88, кв. 23', area: 4, workType: 'установка 3 дверных блоков, монтаж наличников', materialsNote: 'Оплачено через переносную кассу', price: 750, status: 'completed', paymentMethod: 'portable-kassa' },
    { id: '114', description: 'Заказ №114 — Ремонт потолка после залития', createdAt: new Date('2026-10-09T08:40:00'), author: 'Петров Пётр', address: 'ул. Ангарская, д. 40, кв. 12', area: 17, workType: 'очистка, обработка антигрибком, шпаклёвка', materialsNote: 'Нужна краска водоэмульсионная 5 л', price: 620, status: 'paid', paymentMethod: 'cash' },
    { id: '115', description: 'Заказ №115 — Укладка плитки в коридоре', createdAt: new Date('2026-09-15T16:15:00'), author: 'Сидорова Анна', address: 'ул. Кунцевщина, д. 19, кв. 77', area: 9.5, workType: 'грунтовка, укладка плитки 60x60, затирка швов', materialsNote: 'Работы выполнены в срок', price: 890, status: 'completed', paymentMethod: 'portable-kassa' },
    { id: '116', description: 'Заказ №116 — Ремонт встроенной мебели и стен', createdAt: new Date('2026-10-18T13:20:00'), author: 'Козлов Дмитрий', address: 'пр. Дзержинского, д. 104, кв. 61', area: 15, workType: 'реставрация фасадов шкафа, покраска стен', materialsNote: 'Требуется подбор эмали', price: 1150, status: 'queued', paymentMethod: 'cash' },
    { id: '117', description: 'Заказ №117 — Электромонтажные работы в квартире', createdAt: new Date('2026-10-11T10:10:00'), author: 'Морозов Алексей', address: 'ул. Тимирязева, д. 65, кв. 18', area: 48, workType: 'замена электропроводки, сборка щитка', materialsNote: 'Кабель ВВГнг-LS и автоматы учтены', price: 2750, status: 'paid', paymentMethod: 'bank-transfer' },
    { id: '118', description: 'Заказ №118 — Ремонт гардеробной комнаты', createdAt: new Date('2026-09-25T15:30:00'), author: 'Новикова Елена', address: 'ул. Одоевского, д. 52, кв. 40', area: 5.5, workType: 'монтаж стеллажной системы, подсветка', materialsNote: 'Заказ завершён', price: 840, status: 'completed', paymentMethod: 'portable-kassa' },
    { id: '119', description: 'Заказ №119 — Шумоизоляция стены в спальне', createdAt: new Date('2026-10-19T12:00:00'), author: 'Иванов Иван', address: 'ул. Рафиева, д. 31, кв. 88', area: 12, workType: 'каркасная шумоизоляция, обшивка ГКЛ', materialsNote: 'Предварительный расчёт готов', price: 1680, status: 'queued', paymentMethod: 'bank-transfer' },
    { id: '120', description: 'Заказ №120 — Обновление кухонного фартука', createdAt: new Date('2026-10-06T09:45:00'), author: 'Петров Пётр', address: 'ул. Есенина, д. 17, кв. 29', area: 3.5, workType: 'демонтаж старой плитки, укладка плитки "кабанчик"', materialsNote: 'Оплата наличными мастеру', price: 520, status: 'paid', paymentMethod: 'cash' }
];

class OrderController {
    constructor(fallbackOrders = []) {
        this._orders = [];
        this._pricePerSqm = 80;
        this._fallbackOrders = fallbackOrders;
        this.restore();
    }

    _isValidString(value) {
        return typeof value === 'string' && value.trim().length > 0;
    }

    _isValidDate(value) {
        return value instanceof Date && !Number.isNaN(value.getTime());
    }

    _isUniqueId(id) {
        return !this._orders.some(order => order.id === String(id));
    }

    _generateNextId() {
        const maxId = this._orders.reduce((max, o) => {
            const num = parseInt(o.id, 10);
            return Number.isNaN(num) ? max : Math.max(max, num);
        }, 100);
        return String(maxId + 1);
    }

    save() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this._orders));
        } catch (err) {
            console.error('Ошибка сохранения в localStorage:', err);
        }
    }

    restore() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                this._orders = [];
                this.addAll(this._fallbackOrders);
                this.save();
                return;
            }
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                this._orders = [];
                parsed.forEach(item => {
                    const order = new Order(item);
                    if (this.validateObj(order, true)) {
                        this._orders.push(order);
                    }
                });
            }
        } catch (err) {
            console.error('Ошибка чтения из localStorage:', err);
            this._orders = [];
            this.addAll(this._fallbackOrders);
        }
    }

    validateObj(obj, checkUniqueId = true) {
        if (!obj || typeof obj !== 'object') return false;
        if (!this._isValidString(String(obj.id))) return false;
        if (checkUniqueId && !this._isUniqueId(obj.id)) return false;
        if (!this._isValidString(obj.description) || obj.description.length >= 200) return false;
        if (!this._isValidDate(obj.createdAt)) return false;
        if (!this._isValidString(obj.author)) return false;
        if (obj.photoLink !== undefined && typeof obj.photoLink !== 'string') return false;
        if (!this._isValidString(obj.address)) return false;
        if (typeof obj.area !== 'number' || Number.isNaN(obj.area) || obj.area <= 0) return false;
        if (!this._isValidString(obj.workType)) return false;
        if (typeof obj.price !== 'number' || Number.isNaN(obj.price) || obj.price < 0) return false;
        if (!Object.keys(STATUS_LABELS).includes(obj.status)) return false;
        if (!Object.keys(PAYMENT_LABELS).includes(obj.paymentMethod)) return false;
        return true;
    }

    getFilteredOrders(filterConfig = {}) {
        let result = [...this._orders];

        if (filterConfig && typeof filterConfig === 'object') {
            if (filterConfig.status) {
                result = result.filter(o => o.status === filterConfig.status);
            }
            if (filterConfig.paymentMethod) {
                result = result.filter(o => o.paymentMethod === filterConfig.paymentMethod);
            }
            if (filterConfig.search) {
                const q = String(filterConfig.search).toLowerCase().trim();
                result = result.filter(o =>
                    o.id.toLowerCase().includes(q) ||
                    o.description.toLowerCase().includes(q) ||
                    o.address.toLowerCase().includes(q) ||
                    o.author.toLowerCase().includes(q) ||
                    o.workType.toLowerCase().includes(q)
                );
            }
        }

        const sortBy = (filterConfig && filterConfig.sort) ? filterConfig.sort : 'date-desc';
        switch (sortBy) {
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'id-asc':
                result.sort((a, b) => Number(a.id) - Number(b.id));
                break;
            case 'date-desc':
            default:
                result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
                break;
        }

        return result;
    }

    getObjs(skip = 0, top = 10, filterConfig = {}) {
        const filtered = this.getFilteredOrders(filterConfig);
        return filtered.slice(skip, skip + top);
    }

    getObj(id) {
        return this._orders.find(o => o.id === String(id)) || null;
    }

    addObj(objData) {
        const order = objData instanceof Order ? objData : new Order(objData);
        if (!this.validateObj(order, true)) return false;
        this._orders.push(order);
        this.save();
        return true;
    }

    editObj(id, patch) {
        if (!patch || typeof patch !== 'object') return false;
        const index = this._orders.findIndex(o => o.id === String(id));
        if (index === -1) return false;

        const safePatch = { ...patch };
        delete safePatch.id;
        delete safePatch.author;
        delete safePatch.createdAt;

        const updated = new Order({ ...this._orders[index], ...safePatch });
        if (!this.validateObj(updated, false)) return false;

        this._orders[index] = updated;
        this.save();
        return true;
    }

    removeObj(id) {
        const initialLen = this._orders.length;
        this._orders = this._orders.filter(o => o.id !== String(id));
        const removed = this._orders.length < initialLen;
        if (removed) this.save();
        return removed;
    }

    addAll(orders) {
        if (!Array.isArray(orders)) return [];
        const invalid = [];
        orders.forEach(o => {
            const order = o instanceof Order ? o : new Order(o);
            if (this.validateObj(order, true)) {
                this._orders.push(order);
            } else {
                invalid.push(o);
            }
        });
        return invalid;
    }

    createOrder(area, address, workType, paymentMethod, author = 'Гость') {
        const id = this._generateNextId();
        const estimatedPrice = Math.round(Number(area) * this._pricePerSqm);
        const order = new Order({
            id,
            description: `Заказ №${id} — ${workType}`,
            createdAt: new Date(),
            author,
            address,
            area: Number(area),
            workType,
            materialsNote: `Предварительный расчёт выполнен (${Math.ceil(area * 0.4)} уп. материалов)`,
            price: estimatedPrice,
            status: 'queued',
            paymentMethod
        });
        return this.addObj(order) ? order : null;
    }

    clear() {
        this._orders = [];
        this.save();
    }
}

class PaymentController {
    constructor(orderController) {
        this._orderController = orderController;
    }

    _resolvePaymentStrategy(paymentMethod) {
        switch (paymentMethod) {
            case 'cash': return new CashPayment();
            case 'portable-kassa': return new PortableCashRegisterPayment();
            case 'bank-transfer': return new BankTransferPayment();
            default: return null;
        }
    }

    executePayment(orderId, paymentMethod) {
        const order = this._orderController.getObj(orderId);
        if (!order) return false;
        const method = paymentMethod || order.paymentMethod;
        const payment = this._resolvePaymentStrategy(method);
        if (!payment) return false;

        payment.payTheOrder(order);
        return this._orderController.editObj(orderId, {
            paymentMethod: method,
            status: 'paid'
        });
    }
}

class OrderView {
    constructor() {
        this._userInfoEl = document.getElementById('user-info');
        this._loginFormEl = document.getElementById('login-form');
        this._logoutBtnEl = document.getElementById('logout-btn');
        this._createNavEl = document.getElementById('nav-create-order');
        this._statusSelect = document.getElementById('filter-status');
        this._paymentSelect = document.getElementById('filter-payment');
        this._ordersContainer = document.getElementById('orders-list');
        this._loadMoreBtn = document.getElementById('load-more-btn');
        this._detailsContainer = document.getElementById('order-details-content');
    }

    _formatDate(date) {
        return date.toLocaleDateString('ru-RU');
    }

    renderHeader(currentUser) {
        if (this._userInfoEl) {
            this._userInfoEl.textContent = currentUser
                ? `Пользователь: ${currentUser} (доступно добавление, редактирование и удаление)`
                : 'Режим гостя (войдите, чтобы создавать, редактировать и удалять заказы)';
        }
        if (this._createNavEl) {
            this._createNavEl.style.display = currentUser ? 'inline' : 'none';
        }
        if (this._loginFormEl) {
            this._loginFormEl.style.display = currentUser ? 'none' : 'flex';
        }
        if (this._logoutBtnEl) {
            this._logoutBtnEl.style.display = currentUser ? 'inline-block' : 'none';
        }
    }

    populateFilters() {
        if (this._statusSelect) {
            this._statusSelect.innerHTML = '<option value="">Все статусы</option>';
            Object.entries(STATUS_LABELS).forEach(([value, label]) => {
                const option = document.createElement('option');
                option.value = value;
                option.textContent = label;
                this._statusSelect.appendChild(option);
            });
        }
        if (this._paymentSelect) {
            this._paymentSelect.innerHTML = '<option value="">Любой способ</option>';
            Object.entries(PAYMENT_LABELS).forEach(([value, label]) => {
                const option = document.createElement('option');
                option.value = value;
                option.textContent = label;
                this._paymentSelect.appendChild(option);
            });
        }
    }

    renderOrders(orders, currentUser, hasMore = false) {
        if (!this._ordersContainer) return;
        this._ordersContainer.innerHTML = '';

        if (!orders.length) {
            const empty = document.createElement('p');
            empty.className = 'empty-message';
            empty.textContent = 'По заданным параметрам заказы не найдены.';
            this._ordersContainer.appendChild(empty);
        } else {
            orders.forEach(order => {
                const article = document.createElement('article');
                article.dataset.id = order.id;

                const statusText = STATUS_LABELS[order.status] || order.status;
                const paymentText = PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod;
                const isoDate = order.createdAt.toISOString().split('T')[0];

                const actionsHtml = currentUser
                    ? `
                        <a href="#order-details-section" data-action="details" data-id="${order.id}">Открыть детали и оплату</a>
                        <a href="#change-order-section" data-action="edit" data-id="${order.id}">Редактировать заказ</a>
                        <button type="button" data-action="delete" data-id="${order.id}">Удалить</button>
                      `
                    : `<a href="#order-details-section" data-action="details" data-id="${order.id}">Открыть детали</a>`;

                article.innerHTML = `
                    <header>
                        <h3>${order.description}</h3>
                        <p>Статус: <strong>${statusText}</strong></p>
                    </header>
                    <dl>
                        <dt>Адрес</dt>
                        <dd>${order.address}</dd>
                        <dt>Площадь и вид работ</dt>
                        <dd>${order.area} м² — ${order.workType}</dd>
                        <dt>Стоимость и материалы</dt>
                        <dd>${order.price.toLocaleString('ru-RU')} руб. ${order.materialsNote || ''}</dd>
                        <dt>Способ оплаты</dt>
                        <dd>${paymentText}</dd>
                        <dt>Автор / менеджер</dt>
                        <dd>${order.author}</dd>
                        <dt>Дата создания</dt>
                        <dd><time datetime="${isoDate}">${this._formatDate(order.createdAt)}</time></dd>
                    </dl>
                    <div>${actionsHtml}</div>
                `;
                this._ordersContainer.appendChild(article);
            });
        }

        if (this._loadMoreBtn) {
            this._loadMoreBtn.style.display = hasMore ? 'inline-block' : 'none';
        }
    }

    checkTheOrder(order) {
        if (!this._detailsContainer || !order) return false;
        this._detailsContainer.innerHTML = `
            <p>Текущий статус: <strong>${STATUS_LABELS[order.status] || order.status}</strong></p>
            <dl>
                <dt>Номер заказа</dt>
                <dd>№${order.id}</dd>
                <dt>Адрес</dt>
                <dd>${order.address}</dd>
                <dt>Площадь и виды работ</dt>
                <dd>${order.area} м² — ${order.workType}</dd>
                <dt>Материалы и стоимость</dt>
                <dd>${order.price.toLocaleString('ru-RU')} руб. ${order.materialsNote || ''}</dd>
                <dt>Способ оплаты</dt>
                <dd>${PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}</dd>
                <dt>Дата создания</dt>
                <dd>${this._formatDate(order.createdAt)}</dd>
            </dl>
        `;
        return true;
    }

    fillEditForm(order) {
        if (!order) return;
        const idEl = document.getElementById('edit-order-id');
        const addrEl = document.getElementById('change-address');
        const areaEl = document.getElementById('change-area');
        const workEl = document.getElementById('change-work-type');
        const payEl = document.getElementById('change-payment-method');

        if (idEl) idEl.value = order.id;
        if (addrEl) addrEl.value = order.address;
        if (areaEl) areaEl.value = order.area;
        if (workEl) workEl.value = order.workType;
        if (payEl) payEl.value = order.paymentMethod;
    }
}

window.app = (function () {
    const orderController = new OrderController(initialOrders);
    const paymentController = new PaymentController(orderController);
    const orderView = new OrderView();

    let currentUser = localStorage.getItem(USER_STORAGE_KEY) || null;
    let visibleCount = 10;
    let currentFilter = {};
    let activeOrderId = null;

    function refreshView() {
        orderView.renderHeader(currentUser);
        const allFiltered = orderController.getFilteredOrders(currentFilter);
        const ordersToShow = allFiltered.slice(0, visibleCount);
        const hasMore = visibleCount < allFiltered.length;
        orderView.renderOrders(ordersToShow, currentUser, hasMore);
    }

    function bindEvents() {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', event => {
                event.preventDefault();
                const nameInput = document.getElementById('login-name');
                const username = nameInput ? nameInput.value.trim() : '';
                if (!username) return;
                currentUser = username;
                localStorage.setItem(USER_STORAGE_KEY, currentUser);
                loginForm.reset();
                refreshView();
            });
        }

        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                currentUser = null;
                localStorage.removeItem(USER_STORAGE_KEY);
                refreshView();
            });
        }

        const filterForm = document.getElementById('filter-form');
        if (filterForm) {
            filterForm.addEventListener('submit', event => {
                event.preventDefault();
                currentFilter = {
                    search: document.getElementById('search-order')?.value || '',
                    status: document.getElementById('filter-status')?.value || '',
                    paymentMethod: document.getElementById('filter-payment')?.value || '',
                    sort: document.getElementById('sort-orders')?.value || 'date-desc'
                };
                visibleCount = 10;
                refreshView();
            });

            filterForm.addEventListener('reset', () => {
                setTimeout(() => {
                    currentFilter = {};
                    visibleCount = 10;
                    refreshView();
                }, 0);
            });
        }

        const loadMoreBtn = document.getElementById('load-more-btn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                visibleCount += 10;
                refreshView();
            });
        }

        const ordersList = document.getElementById('orders-list');
        if (ordersList) {
            ordersList.addEventListener('click', event => {
                const actionEl = event.target.closest('[data-action]');
                if (!actionEl) return;

                const action = actionEl.dataset.action;
                const id = actionEl.dataset.id;
                if (!id) return;

                if (action === 'delete') {
                    if (!currentUser) return;
                    orderController.removeObj(id);
                    refreshView();
                } else if (action === 'edit') {
                    activeOrderId = id;
                    const order = orderController.getObj(id);
                    orderView.fillEditForm(order);
                } else if (action === 'details') {
                    activeOrderId = id;
                    const order = orderController.getObj(id);
                    orderView.checkTheOrder(order);
                    const paySelect = document.getElementById('choose-payment-method');
                    if (paySelect && order) paySelect.value = order.paymentMethod;
                }
            });
        }

        const createForm = document.getElementById('create-order-form');
        if (createForm) {
            createForm.addEventListener('submit', event => {
                event.preventDefault();
                if (!currentUser) return;

                const address = document.getElementById('new-address')?.value.trim();
                const area = parseFloat(document.getElementById('new-area')?.value);
                const workType = document.getElementById('new-work-type')?.value.trim();
                const paymentMethod = document.getElementById('new-payment-method')?.value;

                if (!address || Number.isNaN(area) || area <= 0 || !workType) return;

                orderController.createOrder(area, address, workType, paymentMethod, currentUser);
                createForm.reset();
                refreshView();
                window.location.hash = '#orders-list-section';
            });
        }

        const editForm = document.getElementById('edit-order-form');
        if (editForm) {
            editForm.addEventListener('submit', event => {
                event.preventDefault();
                if (!currentUser) return;

                const id = document.getElementById('edit-order-id')?.value || activeOrderId;
                const address = document.getElementById('change-address')?.value.trim();
                const area = parseFloat(document.getElementById('change-area')?.value);
                const workType = document.getElementById('change-work-type')?.value.trim();
                const paymentMethod = document.getElementById('change-payment-method')?.value;

                if (!id) return;
                const patch = {};
                if (address) patch.address = address;
                if (!Number.isNaN(area) && area > 0) patch.area = area;
                if (workType) patch.workType = workType;
                if (paymentMethod) patch.paymentMethod = paymentMethod;

                orderController.editObj(id, patch);
                refreshView();
                window.location.hash = '#orders-list-section';
            });
        }

        const paymentForm = document.getElementById('payment-form');
        if (paymentForm) {
            paymentForm.addEventListener('submit', event => {
                event.preventDefault();
                if (!activeOrderId) return;
                const method = document.getElementById('choose-payment-method')?.value;
                paymentController.executePayment(activeOrderId, method);
                const updated = orderController.getObj(activeOrderId);
                orderView.checkTheOrder(updated);
                refreshView();
            });
        }
    }

    function init() {
        orderView.populateFilters();
        bindEvents();
        refreshView();
    }

    return {
        init,
        resetStorage() {
            localStorage.removeItem(STORAGE_KEY);
            orderController.restore();
            visibleCount = 10;
            refreshView();
        }
    };
})();

document.addEventListener('DOMContentLoaded', () => {
    window.app.init();
});