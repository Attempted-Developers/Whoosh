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