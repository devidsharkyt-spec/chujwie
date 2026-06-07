var params = new URLSearchParams(window.location.search);

(function enforceDemoLogin(){
    var currentPage = (location.pathname.split('/').pop() || '').toLowerCase();
    var publicPages = ['id.html', 'index.html', 'app.html'];

    var authenticated = sessionStorage.getItem('mobDemoAuthenticated') === '1' ||
        localStorage.getItem('mobDemoAuthenticated') === '1';

    if (!publicPages.includes(currentPage) && !authenticated) {
        location.replace('id.html' + (params.toString() ? '?' + params.toString() : ''));
        return;
    }
})();

var ROUTES = {
    home: 'home.html',
    services: 'services.html',
    qr: 'qr.html',
    search: 'search.html',
    more: 'more.html',
    moreid: 'moreid.html',
    id: 'id.html',
    shortcuts: 'shortcuts.html',
    pesel: 'pesel.html',
    scanqr: 'scanqr.html',
    showqr: 'showqr.html',
    gen: 'gen.html',
    card: 'card.html',
    student: 'student.html',
};

function sendTo(key){
    var qs = params.toString();
    var file = ROUTES[String(key)] || (String(key).endsWith('.html') ? String(key) : String(key) + '.html');
    var href = file + (qs ? `?${qs}` : '');
    location.href = href;
}

document.querySelectorAll(".bottom_element_grid").forEach((element) => {
    element.addEventListener('click', () => {
        sendTo(element.getAttribute("send"))
    })
})
