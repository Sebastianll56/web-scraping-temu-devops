# Análisis de productos de comercio electrónico mediante Web Scraping y DevOps

## 1. Descripción del proyecto

Este proyecto académico tiene como finalidad aplicar técnicas de extracción, procesamiento y análisis de información de productos publicados en plataformas de comercio electrónico, utilizando Python, BeautifulSoup y herramientas de desarrollo de software.

El producto seleccionado para el análisis es un portátil SUXI 2026 de 15,6 pulgadas, publicado en la plataforma Temu.

El proyecto se desarrolla mediante dos componentes principales:

- **Procesamiento de información:** utiliza Python y BeautifulSoup para analizar un documento HTML local de demostración y extraer información relacionada con el título, precio, calificación y cantidad de reseñas.
- **Aplicación web:** permite consultar los indicadores observados del producto, visualizar sus características técnicas, evaluar un presupuesto y descargar los datos en formato JSON.

La solución también incorpora herramientas DevOps para la gestión de versiones, la ejecución de pruebas automatizadas y la publicación continua de la aplicación web mediante GitHub Actions y GitHub Pages.

La extracción implementada se realiza sobre un documento HTML local construido con información observada en la publicación. No realiza solicitudes automatizadas directamente a Temu.

## 2. Objetivos

### 2.1. Objetivo general

Desarrollar una solución académica para el análisis de información de productos de comercio electrónico, integrando técnicas de Web Scraping, procesamiento de datos, desarrollo web y automatización de procesos mediante herramientas DevOps.

### 2.2. Objetivos específicos

- Aplicar BeautifulSoup para analizar documentos HTML.
- Extraer y organizar información de productos de comercio electrónico.
- Estructurar los resultados de extracción en formato JSON.
- Desarrollar una aplicación web para visualizar los datos obtenidos.
- Implementar una herramienta interactiva para evaluar presupuestos.
- Gestionar el código fuente utilizando Git y GitHub.
- Incorporar pruebas automatizadas con Pytest y Node.js.
- Configurar un flujo de integración continua mediante GitHub Actions.
- Automatizar el despliegue de la aplicación mediante GitHub Pages.
- Documentar el proceso de desarrollo y las configuraciones implementadas.

## 3. Tecnologías utilizadas

| Tecnología | Aplicación dentro del proyecto |
|---|---|
| Python | Procesamiento y extracción de información. |
| BeautifulSoup | Análisis de documentos HTML. |
| Pytest | Pruebas automatizadas del módulo de scraping. |
| JavaScript | Lógica de la aplicación web y evaluación de presupuestos. |
| Node.js | Ejecución de pruebas automatizadas de JavaScript. |
| HTML5 | Estructura de la aplicación web. |
| CSS3 | Diseño y presentación de la interfaz. |
| JSON | Almacenamiento e intercambio de información. |
| Git | Control de versiones. |
| GitHub | Administración del repositorio y colaboración mediante ramas y Pull Requests. |
| GitHub Actions | Automatización de integración y despliegue continuo. |
| GitHub Pages | Publicación de la aplicación web. |

## 4. Estructura del proyecto

El proyecto se organiza mediante carpetas que separan el código fuente, los datos de entrada, los resultados, las pruebas y los archivos de documentación.

```text
web-scraping-temu-devops/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── data/
│   └── pagina_autorizada.html
│
├── docs/
│   ├── assets/
│   │   ├── app.js
│   │   └── styles.css
│   │
│   └── index.html
│
├── results/
│   └── resultado_extraccion.json
│
├── src/
│   └── scraping.py
│
├── tests/
│   ├── test_app.js
│   └── test_scraping.py
│
├── .gitignore
├── requirements.txt
└── README.md
```

### 4.1. Descripción de las carpetas

- **.github/workflows:** contiene el archivo de configuración del proceso CI/CD.
- **data:** almacena el documento HTML local utilizado como entrada para el proceso de extracción.
- **docs:** contiene los archivos de la aplicación web que se publican mediante GitHub Pages.
- **docs/assets:** almacena los archivos JavaScript y CSS utilizados por la interfaz.
- **results:** contiene los resultados generados durante la extracción de información.
- **src:** almacena el código fuente del proceso de scraping.
- **tests:** contiene las pruebas automatizadas de Python y JavaScript.

## 5. Descripción del producto analizado

El producto seleccionado corresponde a un portátil SUXI 2026 de 15,6 pulgadas publicado en Temu.

Los indicadores y características utilizados en la aplicación son los siguientes:

| Característica | Información observada |
|---|---|
| Producto | Portátil SUXI 2026 |
| Plataforma | Temu |
| Precio observado | $900.646 COP |
| Calificación | 5,0 sobre 5 |
| Reseñas visibles | 5 |
| Ventas visibles | 35 |
| Procesador | Intel 6500Y |
| Memoria RAM | 16 GB DDR4 |
| Almacenamiento | 128 GB SSD |
| Pantalla | 15,6 pulgadas HD IPS |

Los campos de título, precio, calificación y cantidad de reseñas se procesan mediante el documento HTML local. Las especificaciones técnicas y el indicador de ventas se transcribieron de la captura aportada para la actividad.

## 6. Instalación y configuración

### 6.1. Requisitos previos

Para ejecutar el proyecto se requieren:

- Python.
- Node.js.
- Git.
- Visual Studio Code o un editor de código equivalente.
- Conexión a Internet para clonar el repositorio y utilizar GitHub.

El flujo de GitHub Actions utiliza Python 3.12 y Node.js 24 para ejecutar las validaciones automatizadas.

### 6.2. Clonar el repositorio

```bash
git clone https://github.com/Sebastianll56/web-scraping-temu-devops.git
```

Ingresar al directorio:

```bash
cd web-scraping-temu-devops
```

### 6.3. Crear el entorno virtual de Python

```bash
python -m venv .venv
```

### 6.4. Instalar las dependencias

En Windows PowerShell:

```powershell
.\.venv\Scripts\python.exe -m pip install --upgrade pip
```

Instalar las dependencias del proyecto:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

No se requieren paquetes adicionales de npm para las pruebas JavaScript, ya que se utiliza el ejecutor integrado de Node.js.

## 7. Ejecución del proceso de Web Scraping

El módulo principal se encuentra en:

`src/scraping.py`

Para ejecutar el proceso de extracción, utilizar:

```powershell
.\.venv\Scripts\python.exe .\src\scraping.py
```

El programa analiza el documento HTML local, procesa los campos definidos y genera un archivo JSON con la información extraída.

Los resultados se almacenan en:

`results/resultado_extraccion.json`

Este proceso permite organizar la información mediante una estructura de datos que puede utilizarse posteriormente en otras etapas del proyecto.

## 8. Aplicación web de análisis

La aplicación web se encuentra en la carpeta `docs` y permite consultar los datos documentados del portátil SUXI 2026.

El archivo principal es:

`docs/index.html`

Los recursos complementarios son:

- `docs/assets/app.js`
- `docs/assets/styles.css`

### 8.1. Funcionalidades implementadas

**Panel de indicadores**

Presenta el precio observado, la calificación, las reseñas visibles y el indicador de ventas.

**Ficha técnica del producto**

Muestra las características del portátil, incluyendo procesador, memoria RAM, almacenamiento y pantalla.

**Evaluador interactivo de presupuesto**

Permite ingresar un presupuesto máximo y compararlo con el precio observado del producto.

La herramienta contempla tres resultados principales:

- Presupuesto inferior al precio del producto.
- Presupuesto superior al precio del producto.
- Presupuesto exactamente igual al precio observado.

También valida valores vacíos, cero, negativos y datos no numéricos.

**Descarga de información JSON**

Permite descargar un archivo con los datos del producto y su procedencia.

El archivo generado se denomina:

`analisis_portatil_suxi_2026.json`

### 8.2. Ejecutar la aplicación localmente

En Windows PowerShell se puede abrir la aplicación mediante:

```powershell
Start-Process .\docs\index.html
```

También se puede abrir directamente el archivo `index.html` utilizando un navegador web.

## 9. Pruebas automatizadas

El proyecto incorpora dos conjuntos de pruebas automatizadas que permiten verificar el comportamiento de los componentes desarrollados.

### 9.1. Pruebas con Pytest

Las pruebas de Python se encuentran en:

`tests/test_scraping.py`

Para ejecutarlas:

```powershell
.\.venv\Scripts\python.exe -m pytest -v
```

Estas pruebas verifican:

- La extracción de los datos principales del producto.
- El comportamiento del programa ante documentos HTML sin los datos esperados.

Resultado obtenido durante la ejecución local:

**2 pruebas aprobadas.**

### 9.2. Pruebas con Node.js

Las pruebas de JavaScript se encuentran en:

`tests/test_app.js`

Para validar la sintaxis del archivo principal:

```powershell
node --check docs/assets/app.js
```

Para ejecutar las pruebas automatizadas:

```powershell
node --test tests/test_app.js
```

Las nueve pruebas verifican:

1. Carga correcta del precio del producto.
2. Identificación de un presupuesto insuficiente.
3. Identificación de un presupuesto suficiente.
4. Aceptación de un presupuesto exactamente igual al precio.
5. Rechazo de un presupuesto vacío.
6. Rechazo de un presupuesto igual a cero.
7. Rechazo de un presupuesto negativo.
8. Rechazo de valores no numéricos.
9. Formato correcto de los valores monetarios.

Resultado obtenido durante la ejecución local:

**9 pruebas aprobadas.**

### 9.3. Resultado consolidado

| Herramienta | Pruebas | Resultado |
|---|---:|---|
| Pytest | 2 | 2 aprobadas |
| Node.js | 9 | 9 aprobadas |
| **Total** | **11** | **11 aprobadas** |

Las ejecuciones locales registradas finalizaron sin pruebas fallidas.

## 10. Integración continua mediante GitHub Actions

El proyecto implementa un flujo de integración continua mediante GitHub Actions.

La configuración se encuentra en:

`.github/workflows/ci-cd.yml`

El workflow se activa cuando se realizan operaciones de `push` o se crean solicitudes de integración (`pull_request`) dirigidas a la rama principal `main`.

### 10.1. Trabajo de integración continua (CI)

El trabajo denominado `pruebas` ejecuta las siguientes actividades:

1. Descarga el código del repositorio.
2. Configura el entorno de Python.
3. Configura Node.js.
4. Instala las dependencias de Python.
5. Verifica la sintaxis del archivo JavaScript.
6. Ejecuta las nueve pruebas automatizadas con Node.js.
7. Ejecuta las pruebas de Python mediante Pytest.
8. Comprueba la existencia de los archivos principales de la aplicación web.

El proceso permite verificar la calidad de los cambios antes de permitir su publicación.

### 10.2. Trabajo de despliegue continuo (CD)

El trabajo denominado `despliegue` realiza la publicación de la aplicación web.

Este trabajo depende de la finalización exitosa de las pruebas:

`needs: pruebas`

Además, se encuentra condicionado a que el evento corresponda a un `push` en la rama `main`.

Las actividades del despliegue son:

1. Descargar el código del repositorio.
2. Configurar GitHub Pages.
3. Preparar los archivos HTML, CSS y JavaScript.
4. Cargar la carpeta `docs` como artefacto de publicación.
5. Desplegar la aplicación mediante GitHub Pages.

De esta manera, la publicación se realiza después de superar las validaciones automatizadas.

## 11. Gestión de versiones con Git y GitHub

Durante el desarrollo se utiliza Git para controlar las versiones y GitHub para alojar el repositorio remoto.

El flujo de trabajo implementado contempla:

- Rama principal `main`.
- Creación de ramas de trabajo para nuevas funcionalidades y correcciones.
- Registro de cambios mediante commits descriptivos.
- Publicación de ramas en GitHub.
- Creación de solicitudes de integración o Pull Requests.
- Verificación de las comprobaciones automáticas.
- Integración de los cambios en la rama principal.

Este procedimiento permite mantener un historial de modificaciones y verificar los cambios antes de incorporarlos a la versión principal del proyecto.

## 12. Despliegue de la aplicación mediante GitHub Pages

La aplicación web se publica utilizando GitHub Pages y GitHub Actions.

Repositorio:

https://github.com/Sebastianll56/web-scraping-temu-devops

Aplicación publicada:

https://sebastianll56.github.io/web-scraping-temu-devops/

Los archivos utilizados para la publicación se encuentran en la carpeta `docs`.

El flujo de despliegue se ejecuta automáticamente cuando se integran cambios en `main` y las pruebas automatizadas finalizan correctamente.

La ejecución identificada como número 9 registró un resultado exitoso, con ambos trabajos completados:

- Ejecución de pruebas Python y JavaScript.
- Publicación de documentación en GitHub Pages.

La duración total registrada para esta ejecución fue de 35 segundos.

## 13. Resultados y conclusiones

El desarrollo permitió integrar técnicas de procesamiento de documentos HTML con herramientas de desarrollo web y prácticas DevOps.

Se implementó un proceso de extracción de información utilizando Python y BeautifulSoup, complementado con una aplicación web que presenta los indicadores observados del producto seleccionado.

La incorporación de JavaScript permitió desarrollar un evaluador interactivo de presupuestos, mientras que la descarga JSON facilita la consulta y conservación de los datos utilizados.

En cuanto a la calidad del software, se incorporaron pruebas automatizadas con Pytest y Node.js. Se obtuvieron once pruebas aprobadas durante las validaciones locales.

La integración mediante GitHub Actions permitió automatizar la ejecución de las pruebas y condicionar el despliegue a su aprobación. Finalmente, GitHub Pages permitió publicar la aplicación web y verificar su funcionamiento en un entorno accesible desde Internet.

En conclusión, el proyecto permitió aplicar conocimientos de Web Scraping, programación, control de versiones, pruebas automatizadas e integración y despliegue continuo, demostrando la utilidad de estas prácticas para optimizar los procesos de desarrollo de software.

## 14. Consideraciones y limitaciones

La información analizada corresponde a datos observados en una publicación de Temu y transcritos para fines académicos.

El procesamiento de BeautifulSoup se realiza sobre un documento HTML local de demostración. No se ejecutan solicitudes automatizadas ni extracción en vivo directamente desde Temu.

Las especificaciones técnicas adicionales se transcribieron de la captura de la publicación y no fueron verificadas de forma independiente.

El precio, las calificaciones, las reseñas y los indicadores comerciales pueden cambiar en la plataforma.

El evaluador de presupuesto funciona mediante una simulación local y el presupuesto ingresado es definido por el usuario.

Estas consideraciones delimitan el alcance de la solución y permiten identificar el origen de la información presentada.

## 15. Autor

**Sebastian Londoño Londoño**

Programa: Ingeniería en Software y Datos.

Asignatura: Programación para Análisis de Datos.

Institución: IU DIGITAL DE ANTIOQUIA.

Proyecto académico: Evidencia de Aprendizaje 3. Optimización de procesos de desarrollo.