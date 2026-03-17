describe('my first cypress test suite', function () {
    it('can navigate to code repository hosting service', () => {
        cy.visit('http://juliemr.github.io/protractor-demo/')
        cy.get('[ng-model="first"]').type(3)

        cy.get('select[ng-model="operator"]').select('MULTIPLICATION')

        cy.get('[ng-model="second"]').type(10)

        cy.get('#gobutton').click()

        cy.get('h2').should('have.text','30')

        cy.get('tbody tr').first().find('td').eq(1)
        .should('contain.text', '3')
        .and('contain.text', '*')
        .and('contain.text', '10')

        cy.get('tbody tr').first().find('td').eq(2)
        .should('have.text', '30')
    })
})