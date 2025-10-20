import LoginPage from '../../support/page-objects/LoginPage';

describe('Login Tests', () => {
    const loginPage = new LoginPage();

    beforeEach(() => {
        loginPage.visit();
    });

    it('Debería cargar la página de login correctamente', () => {
        loginPage.verifyLoginPageLoaded();
    });

    it('Debería hacer login exitosamente con credenciales válidas', () => {
        loginPage.login('standard_user', 'secret_sauce');

        // Verificar redirección a página de productos
        cy.url().should('include', '/inventory.html');
        cy.get('.inventory_list').should('be.visible');
    });

    it('Debería mostrar error con username incorrecto', () => {
        loginPage.login('usuario_invalido', 'secret_sauce');

        loginPage.verifyErrorMessage('Username and password do not match');
    });

    it('Debería mostrar error con password incorrecto', () => {
        loginPage.login('standard_user', 'password_incorrecto');

        loginPage.verifyErrorMessage('Username and password do not match');
    });

    it('Debería mostrar error con campos vacíos', () => {
        loginPage.clickLogin();

        loginPage.verifyErrorMessage('Username is required');
    });

    it('Debería bloquear usuario locked_out', () => {
        loginPage.login('locked_out_user', 'secret_sauce');

        loginPage.verifyErrorMessage('Sorry, this user has been locked out');
    });
});