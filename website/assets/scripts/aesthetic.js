function transIntroTabs() {
    const tabs = document.querySelectorAll('.tabs');
    let current = 0;
    const intervalMs = 4000;


    setInterval(() => {
        tabs[current].classList.remove('active');
        current = (current + 1) % tabs.length;
        tabs[current].classList.add('active');
    }, intervalMs);
}

function logInPopup() {
    const popup = document.querySelector('#logIn');
    const button = document.querySelector('.logInClickme');

    button.addEventListener("click", (event) => {
        event.stopPropagation();
        popup.classList.add("is-open");
    });

    document.addEventListener('click', (event) => {
        if(popup.classList.contains('is-open') && !popup.contains(event.target)) {
            popup.classList.remove("is-open");
        }
    });
}