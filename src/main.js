import './style.css'

const btnMode = document.getElementById('theme-toggle');

btnMode.addEventListener('click', changeMode);

function changeMode(e){
    document.documentElement.classList.toggle('dark');
}