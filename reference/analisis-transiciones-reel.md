# Cómo cambia de producto el reel, cuadro a cuadro

Fuente: la grabación de pantalla del reel que subió Adolfo (620×414, 30 cuadros por segundo). Revisé solo cuadros fijos, en dos cambios de producto: Matcha → Blueberry (2,60 a 3,30 s) y Blueberry → Mango (3,50 a 4,20 s). Cada cuadro dura 33 ms y el clic cae en 0 ms.

| Elemento | Qué hace en el reel | Tiempos aproximados |
|---|---|---|
| Fondo | Pasa del color viejo al nuevo fundiéndose, con un tono intermedio a mitad de camino | Empieza hacia 100 ms y termina hacia 300 ms |
| Textos de la izquierda (contador, título, descripción, etiquetas) | **No se desplazan de lado.** El viejo se desenfoca y se apaga en su sitio. El título nuevo aparece desenfocado en el mismo lugar (sube unos 4 px) y se vuelve nítido. Luego entra la descripción y al final las etiquetas | El viejo se borra antes de 100 ms. El título nuevo se ve a 120 ms y queda nítido hacia 250 ms. Las etiquetas terminan hacia 400 ms |
| Nombre gigante detrás | El viejo se queda quieto y se apaga. El nuevo sube desde abajo mientras aparece | Las dos palabras se cruzan entre 120 y 250 ms |
| Producto | El nuevo entra desde la derecha y se superpone al viejo. El viejo se corre un poco a la izquierda, sigue nítido un momento y luego se desenfoca y desaparece | El nuevo se ve a la derecha a 120 ms y llega al centro hacia 330 ms. El viejo desaparece entre 220 y 300 ms |
| Ingredientes | Los viejos siguen un momento y se apagan. Los nuevos aparecen en su sitio, desenfocados y luego nítidos | Los nuevos aparecen entre 150 y 350 ms |
| Tarjeta de opciones | No se mueve. Sus opciones se ponen grises, cambian de valor y de tono con el fondo | Entre 30 y 250 ms |
| Píldora de miniaturas | El aro pasa a la miniatura nueva | Inmediato |

## Qué cambié en la web

- Los packs ya no van en una fila que se desliza de lado. Ahora están todos en el mismo sitio y se reemplazan como en la tabla de arriba. El gesto de deslizar con el dedo sigue funcionando.
- Los tiempos de `src/styles/app.css` (bloque "Transiciones, medidas cuadro a cuadro") siguen la tabla.
- La comparación lado a lado está en `comparacion-reel-vs-web.png`. A la izquierda va el reel (Blueberry → Mango) y a la derecha la vista publicada (Verde tropical → Recuperación), en los mismos milisegundos: 50, 120, 200, 300, 420 y 700. La web se grabó en cámara lenta 10× dentro del visor real para que los tiempos sean exactos.

## Diferencias que quedan

- En el reel el producto nuevo ya se asoma a la derecha a 120 ms. En la web se empieza a ver un poco después, hacia 150 a 200 ms.
- El reel usa vasos con salpicaduras. La web usa las bolsas recortadas.
- Las flechas blancas no existen en el reel: las pidió Adolfo y se dibujan al final, hacia 400 ms.
