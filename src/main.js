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
    menuToggle.focus();
}

function validateKey(e){
    if(e.key === 'Escape' && 
        menuToggle.getAttribute('aria-expanded') === 'true'
    ){
        closeMenu();
    }
}

btnMode?.addEventListener('click', changeMode);
menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
});

menuClose?.addEventListener('click', closeMenu);
backdrop?.addEventListener('click', closeMenu);
document.addEventListener('keydown', validateKey);