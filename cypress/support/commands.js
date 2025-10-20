// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//

// -- Commando Iniciar sesión vía UI --
Cypress.Commands.add('loginByAPI', (username = 'standard_user', password = 'secret_sauce') => {
    cy.session([username, password], () => {
        cy.visit('/');
        cy.get('[data-test="username"]').type(username);
        cy.get('[data-test="password"]').type(password);
        cy.get('[data-test="login-button"]').click();
        cy.url().should('include', '/inventory.html');
    });
    cy.visit('/');
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory');
});

// -- Commando Agregar producto al carrito --
Cypress.Commands.add('addProductToCart', (productName) => {
    cy.contains('.inventory_item', productName)
        .find('button')
        .click();
});

// -- Commando Verificar el contador del carrito --
Cypress.Commands.add('verifyCartBadge', (expectedCount) => {
    if (expectedCount > 0) {
        cy.get('.shopping_cart_badge')
            .should('be.visible')
            .and('have.text', expectedCount.toString());
    } else {
        cy.get('.shopping_cart_badge').should('not.exist');
    }
});

// -- Commando Cerrar sesión --
Cypress.Commands.add('logout', () => {
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').click();
});

// -- Commando Generar usuario aleatorio --
Cypress.Commands.add('generateRandomUser', () => {
    const { faker } = require('@faker-js/faker');

    return {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        zipCode: faker.location.zipCode()
    };
});

