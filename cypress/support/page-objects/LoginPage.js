class LoginPage {
    // selectores 
    elements = {
        usernameInput: () => cy.get('[data-test="username"]'),
        passwordInput: () => cy.get('[data-test="password"]'),
        loginButton: () => cy.get('[data-test="login-button"]'),
        errorMessage: () => cy.get('[data-test="error"]'),
        logo: () => cy.get('.login_logo')
    };


    visit() {
        cy.visit('/');
    }

    fillUsername(username) {
        this.elements.usernameInput().clear().type(username);
    }

    fillPassword(password) {
        this.elements.passwordInput().clear().type(password);
    }

    clickLogin() {
        this.elements.loginButton().click();
    }

    // Método compuesto para login completo
    login(username, password) {
        this.fillUsername(username);
        this.fillPassword(password);
        this.clickLogin();
    }

    // Verificaciones
    verifyErrorMessage(expectedMessage) {
        this.elements.errorMessage()
            .should('be.visible')
            .and('contain', expectedMessage);
    }

    verifyLoginPageLoaded() {
        this.elements.logo().should('be.visible');
        this.elements.loginButton().should('be.visible');
    }
}

export default LoginPage;