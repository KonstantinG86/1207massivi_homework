// объявляем массивы и объекты
let header = [
    'Пицца',
    'Паста',
    'Супы',
    'Салаты',
    'Напитки',
    'Десерты',
    'Бакалея',
    'Антипасти',
    'Акции',
    'Комбо',
    'Контакты'
]

let sousesCards = [
    {
        img: 'cheese',
        title: 'Сырный соус',
        prise: 120
    },
    {
        img: 'barbeq',
        title: 'Барбекю',
        prise: 120
    },
    {
        img: 'ranch',
        title: 'Ранч',
        prise: 120
    },
    {
        img: 'sgushenka',
        title: 'Сгущёнка',
        prise: 120
    },
    {
        img: 'malina',
        title: 'Малиновое варенье',
        prise: 120
    },
    {
        img: 'cheese',
        title: 'Сырный соус',
        prise: 120
    }
]


document.addEventListener('DOMContentLoaded', function () {
    // заполняем header
    let headerGroup = '';
    let headerList = document.querySelector('.header__links');
    if (headerList) {
        header.forEach(function (title) {
            headerGroup += `<li>
                                <button>${title}</button>
                            </li>`;
        });
        headerList.innerHTML = headerGroup;
    };

    // Заполняем карточки
    let sousesGroup = '';
    let sousesList = document.querySelector('.souses__content-list');
    if (sousesList) {
        sousesCards.forEach(function (card) {
            sousesGroup += `<li>
                                <div class="souses__content-list-card">
                                    <img src="img/${card.img}.jpg" alt="cheese">
                                    <p>${card.title}</p>
                                    <p class="souses__content-list-card-prise">от ${card.prise} ₽</p>
                                </div>
                            </li>`;
        });
        sousesList.innerHTML = sousesGroup;
    };
});