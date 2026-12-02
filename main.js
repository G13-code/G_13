const themeSwitch = document.getElementById('theme-switch')

const enableTheme = () => {
    document.body.classList.add('Mines')
    localStorage.setItem('Mines', 'active')
}

const disableTheme = () => {
    document.body.classList.remove('Mines')
    localStorage.removeItem('Mines')
}

if (localStorage.getItem('Mines') === 'active') enableTheme()

themeSwitch.addEventListener('click', () => {
    localStorage.getItem('Mines') !== 'active' ? enableTheme() : disableTheme()
})
