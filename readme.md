# Proyecto 2: Sistema de Votaciones

Este programa simula un **sistema de votación electrónica simple**. El usuario puede crear su propia encuesta, definir la cantidad de opciones, definir las opciones, votar y si creó mas de una encuesta, puede seleccionar por que encuesta quiere votar y, al finalizar, el sistema entrega los resultados en pantalla. La idea principal fue aplicar lo aprendido en programación con **estructuras de control, arreglos y funciones**. En un principio pensaba en hacer todo desde la consola, pero se veía poco atractivo y poco entendible, entonces en el primer laboratorio, el profesor nos sugirió incluir un **menú con `switch`** y entradas/salidas con `prompt` y `alert`, lo cual facilita la interacción directa en navegador, además al final le agregué algunos íconos para que se vea más lindo y atractivo a la vista, por más sencilla que sea la interfaz por donde el usuario interactua con el programa.

Este proyecto simula un sistema de encuestas y votaciones en el navegador. Se desarrolló en **dos versiones** para mostrar distintos enfoques de programación en JavaScript:  
- **POO (Programación Orientada a Objetos)**  
- **PF (Programación Funcional)**  

La interacción con el usuario se hace mediante `prompt` y `alert`. 
---

## Variables y estructuras utilizadas

### Enfoque POO
- Se creó la clase `Encuesta`, que guarda:  
  - `titulo` → el nombre de la encuesta  
  - `opciones` → un arreglo con las opciones de respuesta  
  - `votos` → un arreglo paralelo que guarda los votos de cada opción  

Los métodos de la clase permiten mostrar opciones, registrar votos y mostrar resultados.

Las encuestas creadas se almacenan en el arreglo `encuestas`.

### Enfoque PF
- Se usa un arreglo global `encuestasPF` donde cada elemento es un objeto literal con:  
  - `titulo`  
  - `opciones` (array)  
  - `votos` (array de enteros, inicializados en 0)  

Las funciones (`crearEncuestaPF`, `votarEncuestaPF`, `mostrarResultadosPF`) trabajan directamente sobre esa estructura.

---

## Flujo del programa

En ambas versiones la lógica es prácticamente la misma:

1. El usuario entra al **menú principal** (implementado con `switch`) y puede:  
   - Crear encuesta  
   - Votar  
   - Ver resultados  
   - Salir  
2. Si no hay encuestas creadas, se ofrece al usuario la opción de crear una en ese momento.  
3. Al crear encuestas, se valida que tengan **al menos 2 opciones**.  
4. Para votar, se listan encuestas disponibles, luego se listan las opciones y finalmente se registra el voto.  
5. Al ver resultados, se muestran los votos acumulados por opción.  
6. El menú se repite hasta que el usuario decida salir.  

---

## Decisiones de diseño

- **Uso de `prompt` y `alert`**: aunque son modales básicos, permiten cumplir con el requisito de tener una interfaz interactiva rápida, sin necesidad de HTML. Fue la forma más simple de entregar algo funcional en poco tiempo.  
- **Menú con `switch`**: facilita organizar las opciones y extender el programa si más adelante se quieren agregar nuevas funcionalidades.  
- **Validaciones**: se revisan los datos de entrada con bucles `while` para asegurar que no se ingresen valores fuera de rango o vacíos.  
- **Separación POO vs PF**: la idea fue mostrar que el mismo problema puede resolverse de dos maneras distintas:  
  - Con **clases y métodos** (más cercano a modelar objetos del mundo real).  
  - Con **funciones y objetos simples** (más directo y con menos estructura).  

---


