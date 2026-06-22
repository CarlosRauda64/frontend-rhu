
---

# Sistema de Diseño Global: Gestión de Planillas "La Cesta"

Este documento define los patrones visuales, colores y componentes que DEBEN aplicarse estrictamente en todas las pantallas del sistema para mantener la coherencia visual.

## 1. Reglas de Contraste (La regla de oro)

El diseño se basa en un alto contraste para facilitar la lectura de datos:

* **Sobre fondos oscuros (Verde Primario):** El texto y los iconos SIEMPRE deben ser Blancos (`text-white`). *Ejemplo: Headers principales, botones primarios, cabeceras de tablas.*


* **Sobre fondos claros (Blanco o Gris):** El texto SIEMPRE debe ser Gris Oscuro o Negro (`text-gray-800` o `text-gray-900`). *Ejemplo: Fondos de la aplicación, contenido de tarjetas, filas de tablas.*



## 2. Paleta de Colores

* **Color Primario (Verde Institucional):** `#527E4B` o clase `bg-green-700`. Se usa para la barra principal (Hero section), encabezados de tablas, ítem activo del menú y acciones afirmativas (guardar, buscar).


* **Color Secundario (Gris Oscuro):** `#5A5A5A` o clase `bg-gray-600`. Se usa para botones de acciones secundarias (Filtros, Exportar, Editar).


* **Color de Fondo App:** Gris humo muy claro (`bg-gray-50`). Toda pantalla debe llevar este color base de fondo.


* **Color de Contenedores/Tarjetas:** Blanco puro (`bg-white`).


* **Colores Semánticos (Finanzas y Estados):**
* *Deducciones (Negativo) / Errores / Inactivo:* Rojo (`text-red-600` o `bg-red-100`).


* *Ingresos (Positivo) / Éxito / Activo:* Verde Oscuro (`text-green-700` o `bg-green-100`).





## 3. Tipografía

* **Familia:** Sans-serif limpia (Inter, Roboto o `font-sans`).
* **Títulos principales (Hero/Headers):** Tamaño grande (`text-2xl` o `text-3xl`), peso en negrita (`font-bold`). Color depende del fondo (Regla 1).


* **Subtítulos / Títulos de Tarjetas:** Tamaño mediano (`text-lg` o `text-xl`), semi-negrita (`font-semibold`), color `text-gray-800`.


* **Texto normal / Datos de tabla:** Tamaño base (`text-sm`), peso normal, color `text-gray-800`.


* **Etiquetas de formularios (Labels):** Tamaño pequeño (`text-sm`), semi-negrita (`font-medium`), color gris medio (`text-gray-700`).



## 4. Patrones de Componentes (UI Kit)

### Tarjetas (Cards)

Cualquier contenedor de información (formularios, bloques de KPIs, agrupadores) debe seguir esta estructura:

* Fondo: `bg-white`.


* Borde: Redondeado medio (`rounded-lg` o `rounded-xl`).


* Sombra: Muy sutil (`shadow-sm` o `shadow-md`).


* Espaciado interior (Padding): Amplio (`p-6` o `p-8`).



### Botones (Buttons)

Todos los botones deben tener bordes redondeados (`rounded-md`), espaciado interno (`px-4 py-2`) y cambio de color al hacer hover.

* **Botón Primario:** `bg-green-700 text-white hover:bg-green-800`.


* **Botón Secundario:** `bg-gray-600 text-white hover:bg-gray-700`.


* **Botón Outline (Borrador/Cancelar):** `bg-transparent border border-green-700 text-green-700 hover:bg-green-50`.


* **Botones de Acción en Tablas (Pequeños):** Tipo pastilla `rounded-full px-3 py-1 text-xs text-white`.



### Formularios e Inputs (Forms)

* **Contenedor del Input:** Fondo blanco (`bg-white`), borde gris claro (`border-gray-300`), redondeado (`rounded-md`).


* **Texto interno:** Oscuro (`text-gray-900`).


* **Estado Focus (Activo):** Al hacer clic, el borde cambia a verde y adquiere un anillo suave (`focus:border-green-700 focus:ring-1 focus:ring-green-700`).



### Tablas (Tables)

* **Cabecera (`<thead>`):** Fondo verde institucional (`bg-green-700`), texto blanco (`text-white`), tipografía pequeña y en mayúsculas (`text-xs font-bold uppercase`).


* **Filas (`<tbody>`):** Fondo blanco (`bg-white`). Cada fila se separa por una línea sutil inferior (`border-b border-gray-200`). Al hacer hover, la fila puede cambiar ligeramente a `bg-gray-50`.


* **Alineación:** Textos alineados a la izquierda; valores monetarios alineados a la derecha.

### Badges (Píldoras de Estado)

Usados para indicar el estado de un empleado o de una planilla.

* Estructura: Bordes totalmente redondeados (`rounded-full`), texto muy pequeño (`text-xs font-bold`), espaciado (`px-3 py-1`).
* **Activo:** `bg-green-100 text-green-800`.
* **Inactivo:** `bg-red-100 text-red-800`.

## 5. Estructura de Layout Base (Wireframe)

Toda vista completa debe ensamblarse de la siguiente manera:

1. **Navbar:** Superior, fija, fondo blanco (`bg-white`), sombra sutil inferior (`shadow-sm`).
2. **Fondo de vista:** Todo el espacio restante debe ser `bg-gray-50`.


3. **Header Opcional:** Un bloque ancho 100% color verde (`bg-green-700`) con textos blancos para presentar la sección actual.
4. **Contenedor Principal:** Centrado, con ancho máximo (`max-w-7xl mx-auto`) y espaciado (padding) para separar las tarjetas de los bordes.

---

Con este archivo guardado en tu proyecto, cualquier modelo de IA entenderá las reglas lógicas detrás del diseño visual (como la regla del contraste que mencionaste) en lugar de intentar adivinar por cada pantalla.