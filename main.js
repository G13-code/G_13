const themeSwitch = document.getElementById('theme-switch')
const themes = ['Mines', 'Outdoors', 'Backdoor', 'Archives', 'Stairwell']

const applyTheme = (theme) => {
  document.body.classList.remove(...themes)
  if (themes.includes(theme)) {
    document.body.classList.add(theme)
  }
  localStorage.setItem('theme', theme)
}

const saved = localStorage.getItem('theme') || themeSwitch.value
themeSwitch.value = saved
applyTheme(saved)

themeSwitch.addEventListener('change', () => applyTheme(themeSwitch.value))
