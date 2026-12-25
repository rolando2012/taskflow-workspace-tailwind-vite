# TaskFlow - Dashboard UI

Solución al reto de diseño y desarrollo frontend **TaskFlow**, un panel de control moderno, responsivo y accesible construido con **Tailwind CSS v4**, **HTML5 semántico** y **JavaScript**.

---

## 📋 Tabla de contenidos

- [Resumen](#resumen)
  - [El reto](#el-reto)
  - [Capturas de pantalla](#capturas-de-pantalla)
  - [Enlaces](#enlaces)
- [Mi proceso](#mi-proceso)
  - [Tecnologías utilizadas](#tecnologías-utilizadas)
  - [Lo que aprendí](#lo-que-aprendí)
  - [Desarrollo continuo](#desarrollo-continuo)
- [Autor](#autor)

---

## 🚀 Resumen

### El reto

Los usuarios deben poder:

- Ver el diseño óptimo de la interfaz según el tamaño de su dispositivo (**Mobile-first**, Tablet y Desktop).
- Alternar entre el **Modo Claro (Light Mode)** y el **Modo Oscuro (Dark Mode)** con soporte accesible.
- Abrir y cerrar el menú de navegación lateral (**Mobile Drawer**) en dispositivos móviles mediante clic o teclado (`Escape`).
- Interactuar con estados `:hover`, `:focus`, `:active` y validación nativa (`:user-invalid`) en formularios y listas de tareas.
- Navegar íntegramente con teclado mediante un enlace de salto (Skip Link), anillos de enfoque consistentes (:focus-visible) y cierre del menú con Escape
- Visualizar componentes adaptables según el ancho de su contenedor mediante **Container Queries (`@container`)**.
- Abrir y enviar mensajes directos mediante un **Modal Accesible (`<dialog>`)** con gestión completa de foco (*focus trap*, cierre con `Escape`/clic externo y retorno del foco al botón disparador).


### Capturas de pantalla

| Vista Desktop (Light Mode) | Vista Desktop (Dark Mode) |
| :---: | :---: |
| ![Desktop Light](./screenshots/desktop-light.jpeg) | ![Desktop Dark](./screenshots/desktop-dark.jpeg) |

| Vista Mobile (Light Mode) | Vista Mobile (Dark Mode) |
| :---: | :---: |
| ![Mobile Light](./screenshots/mobile-light.png) | ![Mobile Dark](./screenshots/mobile-dark.png) |

### Enlaces

- **Repositorio en GitHub:** [Ver código fuente](https://github.com/rolando2012/taskflow-workspace-tailwind-vite)
- **Sitio en vivo (Live Demo):** [Ver proyecto desplegado](https://rolando2012.github.io/taskflow-workspace-tailwind-vite/)

---

## 🛠️ Mi proceso

### Tecnologías utilizadas

- **HTML5 Semántico** (`<header>`, `<aside>`, `<main>`, `<section>`, `<article>`, `<time>`, `<dialog>`).
- **Tailwind CSS v4** (`@theme`, `@utility`, `@layer components`, `@custom-variant dark`, `@container`).
- **JavaScript (ES6+)** para el control del modo oscuro, la accesibilidad del menú móvil y el ciclo de vida del modal nativo (`showModal()`, evento `cancel` y retorno de foco).
- **Lucide Icons** para iconografía escalable.
- **Accesibilidad Web (WAI-ARIA):** `aria-labelledby`, `aria-label`, `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-current="page"`, `aria-hidden="true"` y navegación por teclado.
- **Accesibilidad real (A11y):** Implementación de Skip Link (sr-only / focus-visible:not-sr-only), anillos de foco unificados con contraste WCAG, bloqueo de tabulación en menús ocultos (invisible) y sincronización con atributos ARIA.

### Lo que aprendí

Durante el desarrollo de este proyecto consolidé prácticas clave de arquitectura CSS moderna y accesibilidad:

1. **Arquitectura con Tailwind CSS v4:** Definición de tokens de diseño con `@theme`, creación de utilidades personalizadas mediante `@utility` (`flex-center`, `shadow-card`, `no-scrollbar`), variantes de modo oscuro basadas en clases (`@custom-variant dark`) y componentes reutilizables en `@layer components`.
2. **Container Queries (`@container`):** Diseño de tarjetas de perfil adaptables capaces de cambiar de disposición vertical a horizontal según el ancho de su contenedor (`<aside>` vs `<main>`).
3. **Selectores relacionales modernos (`:has()` y `peer`):** Uso de modificadores `has-checked:`, `has-focus-visible:`, `peer-checked:` y `user-invalid:` para gestionar estados de tareas completadas, anillos de foco accesible y validaciones nativas sin JavaScript extra.
4. **Accesibilidad real (A11y) y Modales Nativos:** Priorización de HTML nativo mediante `<dialog>` y `.showModal()` para obtener atrapamiento de foco (*focus trap*) y bloqueo del fondo (`::backdrop`), sincronización de atributos ARIA (`aria-labelledby`, `aria-expanded`, `aria-pressed`), retorno explícito del foco al cerrar y anillos `:focus-visible` basados en `outline` compatibles con modos de alto contraste.

```html
<!-- Ejemplo de componente adaptable con Container Queries -->
<section aria-labelledby="member-name-main" class="flex flex-col items-center gap-2 @md:flex-row @md:gap-7">
  <img src="./src/assets/vite.svg" alt="Avatar de Juan Perez" class="rounded-full">
  <div>
    <h2 id="member-name-main" class="text-xl font-semibold">Juan Perez</h2>
    <p>Designer</p>
  </div>
  <button type="button" class="@md:ml-auto btn-effect">Message</button>
</section>
```

### Desarrollo continuo

En futuras iteraciones planeo implementar:

- Persistencia de tareas y preferencia de tema usando `localStorage`.
- Regiones `aria-live` para anunciar dinámicamente la creación o eliminación de tareas.

---

## 👤 Autor

- Github - [@rolando2012](https://github.com/rolando2012)
- LinkedIn - [Rolando Mercado Rojas](https://www.linkedin.com/in/rolando-mercado-rojas/)