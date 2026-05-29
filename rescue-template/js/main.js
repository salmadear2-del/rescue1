const themeBtn = document.getElementById('theme-toggle');
const rtlBtn = document.getElementById('rtl-toggle');

// Dark Mode Toggle
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// RTL Toggle
rtlBtn.addEventListener('click', () => {
    const currentDir = document.body.getAttribute('dir');
    if (currentDir === 'rtl') {
        document.body.setAttribute('dir', 'ltr');
    } else {
        document.body.setAttribute('dir', 'rtl');
    }
});