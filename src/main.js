import './style.css';
import { Bell, Calendar, ChevronDown, ChevronRight, CircleCheckBig, createIcons, LayoutGrid, LinkInterlocked, Menu, Moon, Search, Settings, SquarePen, Sun, Users } from 'lucide';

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
        LinkInterlocked
    }
});

const btnMode = document.getElementById('theme-toggle');
const iconMoon = document.getElementById('icon-moon');
const iconSun = document.getElementById('icon-sun');

function changeMode(e){
    document.documentElement.classList.toggle('dark');
    iconMoon.classList.toggle('hidden');
    iconSun.classList.toggle('hidden');
    const isDark = btnMode.getAttribute('aria-pressed') === 'true';
    changeButton(isDark);
}

function changeButton(isDark){
    if (isDark) {
        btnMode.setAttribute('aria-pressed', 'false');
        btnMode.setAttribute('aria-label', 'Enable dark mode"');
    } else {
        btnMode.setAttribute('aria-pressed', 'true');
        btnMode.setAttribute('aria-label', 'enable light mode"');
    }
}

btnMode?.addEventListener('click', changeMode);
