import './style.css';
import { Bell, Calendar, ChevronDown, ChevronRight, CircleCheckBig, createIcons, LayoutGrid, LinkInterlocked, Menu, Moon, Search, Settings, SquarePen, Sun, Users, X } from 'lucide';

createIcons({
    icons: {
        Moon,
        Sun,
        Menu,
        Bell,
        Search,
        ChevronDown,
        LayoutGrid,
        CircleCheckBig,
        Users,
        ChevronRight,
        Calendar,
        Settings,
        SquarePen,
        LinkInterlocked,
        X
    }
});

const btnMode = document.getElementById('theme-toggle');
const iconMoon = document.getElementById('icon-moon');
const iconSun = document.getElementById('icon-sun');
const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const btnsMessage = document.querySelectorAll('.btn-message');
const modalMessage = document.getElementById('modal-message');
const btnsClose = document.querySelectorAll('.btn-clean');
const formMessage = document.getElementById('form-message');
const header = document.getElementById('header');
const mainContent = document.getElementById('main-content');
let btnCurrent = null;

function changeMode(e){
    const isDark = document.documentElement.classList.toggle('dark');
    iconMoon.classList.toggle('hidden');
    iconSun.classList.toggle('hidden');
    btnMode.setAttribute('aria-pressed', String(isDark));
    btnMode.setAttribute('aria-label', isDark ? 'Disable dark mode' : 'Enable dark mode');
}

function openMenu() {
    sidebar.classList.remove('-translate-x-full');
    sidebar.classList.remove('invisible');
    backdrop.classList.remove('hidden');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    header.inert = true;
    mainContent.inert = true;
    // Doble rAF garantiza que el navegador ya pintó el visibility: visible
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            menuClose.focus();
        });
    });
}

function closeMenu() {
    sidebar.classList.add('-translate-x-full');
    sidebar.classList.add('invisible');
    backdrop.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    header.inert = false;
    mainContent.inert = false;
    menuToggle.focus();
}

function validateKey(e){
    if (e.key !== 'Escape' ) return;
    
    if(menuToggle.getAttribute('aria-expanded') === 'true'){
        closeMenu();
    }
}

function toggleMenu(){
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
}

function openMessage(e){
    modalMessage.showModal();
    btnCurrent = e.currentTarget;
}

function closeMessage(){
    formMessage.reset();
    modalMessage.close();
    btnCurrent?.focus();
    btnCurrent = null;
}

function controlModal(e){
    if (e.target === modalMessage) {
        closeMessage();
    }
}

function cancelModal(e){
    e.preventDefault();
    closeMessage();
}

btnMode?.addEventListener('click', changeMode);
menuToggle?.addEventListener('click', toggleMenu);
menuClose?.addEventListener('click', closeMenu);
backdrop?.addEventListener('click', closeMenu);
document.addEventListener('keydown', validateKey);
btnsMessage.forEach(btn => btn.addEventListener('click', openMessage));
btnsClose.forEach( btn => btn.addEventListener('click', closeMessage));
modalMessage.addEventListener('click', controlModal);
modalMessage.addEventListener('cancel', cancelModal);