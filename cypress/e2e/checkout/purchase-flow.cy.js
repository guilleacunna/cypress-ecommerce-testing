// cypress/e2e/checkout/purchase-flow.cy.js

import CartPage from '../../support/page-objects/CartPage';
import CheckoutPage from '../../support/page-objects/CheckoutPage';

describe('Flujo completo de compra E2E', () => {
    const cartPage = new CartPage();
    const checkoutPage = new CheckoutPage();

    beforeEach(() => {
        // Usar custom command para login rápido
        cy.loginByAPI();
    });

    it('Debería completar una compra exitosamente', () => {
        // 1. Agregar productos al carrito
        cy.addProductToCart('Sauce Labs Backpack');
        cy.addProductToCart('Sauce Labs Bike Light');

        // Verificar contador del carrito
        cy.verifyCartBadge(2);

        // 2. Ir al carrito
        cartPage.visit();
        cy.url().should('include', '/cart.html');

        // Verificar productos en el carrito
        cartPage.verifyCartItemCount(2);
        cartPage.verifyProductInCart('Sauce Labs Backpack');

        // 3. Proceder al checkout
        cartPage.clickCheckout();
        cy.url().should('include', '/checkout-step-one.html');

        // 4. Llenar información usando fixture
        cy.fixture('users').then((users) => {
            checkoutPage.fillCheckoutInfo(
                users.checkoutInfo.firstName,
                users.checkoutInfo.lastName,
                users.checkoutInfo.zipCode
            );
        });

        checkoutPage.clickContinue();

        // 5. Verificar resumen
        cy.url().should('include', '/checkout-step-two.html');
        cy.get('.cart_item').should('have.length', 2);
        checkoutPage.elements.summaryTotal().should('be.visible');

        // 6. Finalizar compra
        checkoutPage.clickFinish();

        // 7. Verificar éxito
        cy.url().should('include', '/checkout-complete.html');
        checkoutPage.verifyOrderComplete();
    });

    it('Debería poder remover productos del carrito', () => {
        cy.addProductToCart('Sauce Labs Backpack');
        cy.verifyCartBadge(1);

        cartPage.visit();
        cartPage.removeProduct('Sauce Labs Backpack');

        cy.get('.cart_item').should('not.exist');
        cy.verifyCartBadge(0);
    });

    it('Debería validar campos requeridos en checkout', () => {
        cy.addProductToCart('Sauce Labs Backpack');
        cartPage.visit();
        cartPage.clickCheckout();

        // Intentar continuar sin datos
        checkoutPage.clickContinue();
        checkoutPage.verifyErrorMessage('First Name is required');
    });

    it('Debería calcular correctamente el total con impuestos', () => {
        cy.addProductToCart('Sauce Labs Backpack');
        cy.addProductToCart('Sauce Labs Bike Light');

        cartPage.visit();
        cartPage.clickCheckout();

        cy.generateRandomUser().then((user) => {
            checkoutPage.fillCheckoutInfo(user.firstName, user.lastName, user.zipCode);
        });

        checkoutPage.clickContinue();

        // Verificar cálculo correcto
        checkoutPage.elements.summarySubtotal().invoke('text').then((subtotalText) => {
            const subtotal = parseFloat(subtotalText.replace('Item total: $', ''));

            checkoutPage.elements.summaryTax().invoke('text').then((taxText) => {
                const tax = parseFloat(taxText.replace('Tax: $', ''));

                checkoutPage.elements.summaryTotal().invoke('text').then((totalText) => {
                    const total = parseFloat(totalText.replace('Total: $', ''));

                    expect(total).to.equal(subtotal + tax);
                });
            });
        });
    });

    afterEach(() => {
        cy.logout();
    });
});