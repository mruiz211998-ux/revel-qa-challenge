Descripción:

Proyecto de automatización QA End-to-End desarrollado con Playwright y TypeScript para validar flujos principales de la plataforma de renting de vehículos.

Cubre:
Flujo A: Generación de Lead positivo con un caso negativo
Flujo B: Aplicación de Filtro de vehículos

Prerrequisitos:

Antes de ejecutar el proyecto es necesario tener instalado:

Node.js >= 18
npm >= 9

Instalación:

Clonar el repositorio:

git clone <repository-url>

Entrar al proyecto:

cd revel-qa-challenge

Instalar dependencias:

npm install

Instalar navegadores Playwright:

npx playwright install

Ejecución de tests:

Ejecutar todos los tests:

npx playwright test

Ejecutar un archivo específico:

npx playwright test tests/leadFlow.spec.ts
npx playwright test tests/filter.spec.ts

Ejecutar un test concreto

npx playwright test -g "user can submit lead form successfully"
npx playwright test -g "shows validation error with invalid email"

Estructura del proyecto:

project/
│
├── pages/
│   ├── CarsPage.ts
│   ├── CarDetailPage.ts
│   └── LeadFormPage.ts
│
├── tests/
│   ├── leadFlow.spec.ts
│   └── carsFilters.spec.ts
│
├── utils/
│   └── testData.ts
│
├── playwright.config.ts
│
└── README.md

Estrategia:
Uso de POM para una mayor diferenciación entre tests y lógica UI
Uso de tests dinámicos para evitar colisiones y permitir ejecución paralela:
	- Uso de timestamp para generar mails independientes
	- Uso de mathrandom para generar números de teléfono aleatorios
Uso de selectores robustos
	- getByRole()
	- input[name="email"]
	- getByText()
Uso de funciones para sincronización
	- expect(locator).toBeVisible()
	- waitForURL()
	- scrollIntoViewIfNeeded()
Uso de Async y Await para gestión de limpieza

Mejoras Futuras:
Por parte funcional centraría los esfuerzos en finalizar el Flujo A positivo que continua en contratación. Tras ello continuaría automatizando los aspectos más relevantes de la página principal,  concretamente realizar la automatización tanto del Login de un usuario como el registro de un usuario nuevo
Por la parte técnica, me parece especialmente interesante la capacidad de Playwright para hacer trace viewing debido al enorme potencial que presenta para hacer debugging

Uso de IA:
Dado que mi background actual se centra en el testeo manual, la mayor parte del código ha sido realizado por IA concretamente Codex de ChatGPT, centrándome personalmente en la estrategia solicitada por las instrucciones.
Una vez generé una base de código, mi estrategia fue la siguiente:
Identificación del paso a ejecutar
Prueba manual para comprobar que el código base sigue los pasos adecuados (por ejemplo incluir un paso intermedio para aceptar las cookies)
Inspeccionar el selector del paso para poder continuar con la ejecución
Generar el código y comprobar mediante las herramientas --header y --debug que este se comporta de la manera esperada

Autor:
Mario Ruiz García

