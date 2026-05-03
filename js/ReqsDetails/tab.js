function switchTab(tabName) {
    // Изменяем URL только если выбран куратор (tabName === 'curator')
    if (tabName === 'curator') {
        history.pushState(null, null, `#${tabName}`);
    } else {
        // Если выбрана первая вкладка, очищаем хэш
        history.pushState(null, null, window.location.pathname);
    }

    // Переключаем вкладки
    $('.the-tabs-head button').removeClass('active');
    $('.the-tabs-item').removeClass('active');

    if (tabName === 'curator') {
        // Включаем нужную вкладку (куратор)
        $('.the-tabs-head button:eq(1)').addClass('active');
        $('.the-tabs-item:eq(1)').addClass('active');
    } else {
        // Включаем вкладку "что необходимо"
        $('.the-tabs-head button:eq(0)').addClass('active');
        $('.the-tabs-item:eq(0)').addClass('active');
    }

    // Скроллим к блоку с вкладками, если нужно
    const tabBlock = document.querySelector('.breadcrumbs');
    if (tabBlock) {
        tabBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Обработка нажатия кнопок вкладок
$('.the-tabs-head button').click(function () {
    const tabName = $(this).index() === 0 ? '' : 'curator';
    switchTab(tabName);
});

// При загрузке страницы проверяем URL и открываем соответствующую вкладку
$(document).ready(function () {
    const currentTab = window.location.hash.replace('#', '') || '';
    switchTab(currentTab);
});

// Обработка изменения хэша (для работы с ссылками <a href="#curator">)
window.addEventListener('hashchange', function() {
    const currentTab = window.location.hash.replace('#', '');
    switchTab(currentTab);
});