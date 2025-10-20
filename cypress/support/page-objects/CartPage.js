class CartPage {
    elements = {
        cartIcon: () => cy.get('.shopping_cart_link'),
        cartItems: () => cy.get('.cart_item'),
        checkoutButton: () => cy.get('[data-test="checkout"]'),
        continueShoppingButton: () => cy.get('[data-test="continue-shopping"]'),
        removeButton: (productName) => cy.get(`[data-test="remove-${productName.toLowerCase().replace(/\s/g, '-')}"]`)
    };

    visit() {
        this.elements.cartIcon().click();
    }

    clickCheckout() {
        this.elements.checkoutButton().click();
    }

    verifyProductInCart(productName) {
        cy.contains('.cart_item', productName).should('be.visible');
    }

    verifyCartItemCount(count) {
        this.elements.cartItems().should('have.length', count);
    }

    removeProduct(productName) {
        this.elements.removeButton(productName).click();
    }
}

export default CartPage;