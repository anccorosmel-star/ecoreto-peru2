# Requisitos del proyecto — EcoReto Perú

## Requisitos funcionales
1. El sitio debe mostrar el propósito y las instrucciones del juego.
2. Debe explicar los cuatro grupos municipales: aprovechables (verde), no aprovechables (negro), orgánicos (marrón) y peligrosos (rojo).
3. El juego debe presentar 12 residuos, uno por uno.
4. El jugador debe elegir una de cuatro categorías.
5. El sistema debe indicar si la respuesta fue correcta y mostrar una explicación.
6. Cada respuesta correcta suma 10 puntos.
7. Al terminar, debe mostrar el puntaje final y un mensaje según el desempeño.
8. Debe permitir reiniciar el juego.
9. Debe guardar el mejor puntaje en el almacenamiento local del navegador.

## Requisitos no funcionales
- Interfaz en español y adaptable a celular y computadora.
- Navegación clara y botones identificables.
- No requiere instalar programas ni crear una cuenta para jugar.
- Debe funcionar en un navegador moderno con JavaScript habilitado.
- El contenido debe ser educativo y utilizar referencias peruanas.

## Reglas del juego
- Cada reto se responde una sola vez.
- Una respuesta correcta vale 10 puntos.
- Una respuesta incorrecta no suma puntos y muestra la categoría correcta.
- El puntaje máximo es 120 puntos.
- El mejor puntaje se guarda en el dispositivo mediante localStorage.

## Usuarios y datos
El usuario principal es el jugador. No se solicitan nombres, correos ni datos personales. El único dato persistido es el mejor puntaje en el navegador del mismo dispositivo.
