//Variables
let numSecreto = Math.floor(Math.random() * 10) + 1;
let numUsuario = 0;
let intento = 1;
// let palabraIntento = 'intento';

while (numUsuario != numSecreto){
    numUsuario =  prompt("Me indicas un número entre 1 y 10 por favor: ");
    console.log(`El número dado es ${numUsuario}`);

    if (numUsuario == numSecreto){
        //Acertamos, fue verdadera la condición
        alert(`Acertaste, el número secreto es ${numSecreto}. Lo hiciste en ${intento} ${intento == 1 ? 'intento' : 'intentos'}.`);

    } else {
        //Mensaje en consola, muestra el numero secreto
        console.log(`Valor del número secreto: ${numSecreto}`);

        if (numUsuario > numSecreto){
            alert('El número es menor.');

        } else {
            alert('El número es mayor.');
        } 

        intento++;
        //palabraIntento = 'intentos';

        if (intento > 3){
            alert('Llegaste al número de intentos permitidos.');

            break;
        }
    }
}
