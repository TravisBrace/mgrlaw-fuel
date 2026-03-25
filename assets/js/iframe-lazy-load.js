var iframeContainerDiv = document.querySelector('footer .jotform-container');

var iframeCode = '<iframe id="JotFormIFrame-201905881433152" title="Mark G. Rodriguez, P.A." src="https://form.jotform.com/201905881433152" > </iframe'

function loadiframe() {
    if (window.pageYOffset > 0) {
        iframeContainerDiv.insertAdjacentHTML('afterbegin', iframeCode);
        window.removeEventListener('scroll', loadiframe);
    }
}

if (window.pageYOffset <= 0) {
    window.addEventListener('scroll', loadiframe);
} else {
    loadiframe();
}
