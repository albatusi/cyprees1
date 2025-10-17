// Describe el conjunto de pruebas para la funcionalidad de Login
describe('Pruebas para la página de Login', () => {

  // Antes de cada prueba 'it', visita la página de login
  beforeEach(() => {
    // Reemplaza esta URL con la dirección donde se ejecuta tu archivo HTML
    cy.visit('http://127.0.0.1:5500/Prueba01/login.html'); 
  });

  // Caso de prueba 1: Inicio de sesión exitoso
  it('Debe iniciar sesión correctamente con credenciales válidas', () => {
    // 1. Llenar el formulario con los datos correctos
    cy.get('#email').type('demo@demo.com');
    cy.get('#password').type('demo123');

    // 2. Hacer clic en el botón para enviar el formulario
    cy.get('button[type="submit"]').click();

    // 3. Verificar el resultado exitoso
    // El formulario desaparece y aparece un mensaje de "¡Bienvenido!"
    cy.contains('¡Bienvenido!').should('be.visible');
    cy.contains('Redirigiendo...').should('be.visible');

    // Opcional: Verificar que la alerta de error NO sea visible
    cy.get('#loginAlert').should('not.be.visible');
  });

  // Caso de prueba 2: Falla en el inicio de sesión
  it('Debe mostrar un mensaje de error con credenciales incorrectas', () => {
    // 1. Llenar el formulario con datos incorrectos
    cy.get('#email').type('usuario@incorrecto.com');
    cy.get('#password').type('password-malo');

    // 2. Hacer clic en el botón de submit
    cy.get('button[type="submit"]').click();

    // 3. Verificar que se muestra el mensaje de error
    cy.get('#loginAlert')
      .should('be.visible') // La alerta debe ser visible
      .and('contain', 'Usuario o contraseña incorrectos.'); // Y debe contener el texto esperado

    // Opcional: Verificar que el mensaje de bienvenida NO exista
    cy.contains('¡Bienvenido!').should('not.exist');
  });

});