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
    const isDark = document.documentElement.classList.toggle('dark');
    iconMoon.classList.toggle('hidden');
    iconSun.classList.toggle('hidden');
    btnMode.setAttribute('aria-pressed', String(isDark));
    btnMode.setAttribute('aria-label', isDark ? 'Disable dark mode' : 'Enable dark mode');
}

btnMode?.addEventListener('click', changeMode);