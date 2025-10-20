// cypress/support/page-objects/CheckoutPage.js

class CheckoutPage {
    elements = {
        firstNameInput: () => cy.get('[data-test="firstName"]'),
        lastNameInput: () => cy.get('[data-test="lastName"]'),
        zipCodeInput: () => cy.get('[data-test="postalCode"]'),
        continueButton: () => cy.get('[data-test="continue"]'),
        finishButton: () => cy.get('[data-test="finish"]'),
        completeHeader: () => cy.get('.complete-header'),
        completeText: () => cy.get('.complete-text'),
        errorMessage: () => cy.get('[data-test="error"]'),
        summaryTotal: () => cy.get('.summary_total_label'),
        summarySubtotal: () => cy.get('.summary_subtotal_label'),
        summaryTax: () => cy.get('.summary_tax_label')
    };

    fillCheckoutInfo(firstName, lastName, zipCode) {
        this.elements.firstNameInput().type(firstName);
        this.elements.lastNameInput().type(lastName);
        this.elements.zipCodeInput().type(zipCode);
    }

    clickContinue() {
        this.elements.continueButton().click();
    }

    clickFinish() {
        this.elements.finishButton().click();
    }

    verifyOrderComplete() {
        this.elements.completeHeader().should('contain', 'Thank you for your order');
        this.elements.completeText().should('be.visible');
    }

    verifyErrorMessage(message) {
        this.elements.errorMessage()
            .should('be.visible')
            .and('contain', message);
    }
}

export default CheckoutPage;