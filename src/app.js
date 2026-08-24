const chalk = require('chalk');

console.log(chalk.green('Acceso registrado: Ana'));
console.warn(chalk.yellow('Advertencia: intento de acceso sin contraseña'));
console.error(chalk.red('Error: usuario no encontrado'));

console.table([
  { usuario: 'Ana', estado: 'Activo' },
  { usuario: 'Carlos', estado: 'Inactivo' }
]);
