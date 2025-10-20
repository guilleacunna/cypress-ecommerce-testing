# 🧪 E-commerce Testing Automation con Cypress

[![Cypress Tests](https://github.com/guilleacunna/cypress-ecommerce-testing/actions/workflows/cypress.yml/badge.svg)](https://github.com/TU_USUARIO/cypress-ecommerce-testing/actions/workflows/cypress.yml)

Proyecto de automatización de pruebas E2E para una aplicación e-commerce, implementando mejores prácticas de testing y CI/CD.

## 📋 Descripción

Framework de testing automatizado que demuestra:

- ✅ Tests E2E de flujos críticos de usuario
- 🏗️ Patrón Page Object Model
- 🔄 Comandos personalizados reutilizables
- 📊 Fixtures para datos de prueba
- 🚀 Integración continua con GitHub Actions
- 🌐 Ejecución multi-browser (Chrome, Firefox, Edge)

## 🎯 Casos de prueba implementados

### Autenticación (6 tests)
- Login exitoso con credenciales válidas
- Validación de errores con credenciales inválidas
- Prevención de ataques básicos
- Manejo de usuarios bloqueados

### Flujo de compra E2E (4 tests)
- Agregar/remover productos del carrito
- Proceso completo de checkout
- Validación de campos requeridos
- Cálculo correcto de totales con impuestos

 Total: 10 tests automatizados


## 🛠️ Tecnologías utilizadas

- **Cypress** 13.x - Framework de testing E2E
- **JavaScript** - Lenguaje principal
- **Faker.js** - Generación de datos de prueba
- **GitHub Actions** - CI/CD pipeline
- **Page Object Model** - Patrón de diseño

## 📦 Instalación
```bash
# Clonar el repositorio
git clone https://github.com/guilleacunna/cypress-ecommerce-testing.git

# Navegar al directorio
cd cypress-ecommerce-testing

# Instalar dependencias
npm install
```

## ▶️ Ejecución de tests
```bash
# Abrir Cypress en modo interactivo
npm run cypress:open

# Ejecutar todos los tests en modo headless
npm run cypress:run

# Ejecutar tests específicos
npm run cypress:run -- --spec "cypress/e2e/auth/login.cy.js"

# Ejecutar en un navegador específico
npm run cypress:run -- --browser firefox



## Autor

**[Guillermo Acuña Troncoso]**
- LinkedIn: [Guillermo Acuña Troncoso](https://www.linkedin.com/inguillermo-acu%C3%B1a-troncoso-939a4620b/)

- Email: acunaguillermo110@gmail.com
- Github: guilleacunna