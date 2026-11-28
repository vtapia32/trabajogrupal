# Proceso de desarrollo y uso de IA  **"70 Podios"**

## Desarrollo y funcionamiento de la webstory

La webstory *70 Podios* busca cuestionar una idea bastante extendida en el fútbol: que ganar la Champions League es prácticamente una garantía para quedarse con el Balón de Oro. Para ello, analizamos 70 ediciones del premio, entre 1956 y 2025, excluyendo la edición suspendida en 2020 y considerando el Mundial de Qatar 2022 dentro de la entrega de 2023.

A través de este recorrido, buscamos mostrar que el premio no depende de un solo factor. Su resultado ha estado condicionado por distintos elementos según la época, como el rendimiento en las ligas nacionales, los torneos internacionales, los ciclos mundialistas, el peso de los grandes clubes y la regularidad de los futbolistas a lo largo de sus carreras. En ese contexto, también ponemos especial atención a Lionel Messi y Cristiano Ronaldo, dos jugadores que marcaron una época en la historia del galardón.

Para acompañar la lectura, pensamos una navegación que permita recorrer la historia de manera sencilla y sin perder el hilo. La webstory cuenta con una barra superior fija que permite saltar directamente a sus principales secciones: introducción, Champions League, Mundial, Messi y Cristiano Ronaldo, y conclusión. También incorpora un menú adaptado a celulares y una barra que muestra el avance de lectura a medida que el usuario se desplaza por la página.

Además, buscamos que el lector no sea solamente un espectador de los datos, sino que pueda explorarlos. Para eso, incorporamos una línea de tiempo con hitos históricos seleccionables, filtros para buscar información en el archivo de ganadores, filas expandibles y comparaciones entre distintas épocas. Los gráficos también cuentan con información adicional que aparece al pasar el cursor sobre ellos. Por último, incluimos una ventana de metodología para explicar cómo se construyeron y analizaron los datos.

En cuanto al diseño, optamos por una estética oscura, con tonos azules y detalles dorados, que busca transmitir una identidad editorial ligada al fútbol y a la historia del premio. Para los textos utilizamos las tipografías Lora y Poppins, diferenciando los titulares del contenido y los datos. También incorporamos fondos de color marfil en los espacios que requieren una lectura más extensa, con el objetivo de facilitar la comprensión y evitar que la información resulte visualmente agotadora.

## Relación entre la hipótesis, los datos y el resultado final

El punto de partida del proyecto fue la idea de que la Champions League tenía un peso determinante en la elección del Balón de Oro. Sin embargo, al revisar y cruzar la información histórica de los ganadores, sus posiciones en los podios, los clubes en los que jugaban y los títulos colectivos que consiguieron, encontramos que la relación no era tan directa como pensábamos.

Los datos mostraron que la Champions no siempre fue un factor decisivo y que su influencia ha cambiado con el paso de los años. Incluso encontramos períodos en los que ganar el principal torneo europeo no coincidió necesariamente con obtener el Balón de Oro. También aparecieron otros elementos relevantes, como el rendimiento en las competiciones nacionales, los resultados con las selecciones y la continuidad de ciertos futbolistas en la élite.

Este hallazgo nos llevó a replantear la hipótesis inicial. En lugar de intentar demostrar que la Champions define el premio, decidimos construir una historia que permitiera entender por qué esa relación es mucho más compleja y cómo ha cambiado dependiendo del contexto histórico.

A partir de esas preguntas organizamos las visualizaciones. Cada gráfico busca responder una parte de la investigación: qué títulos consiguieron los ganadores, cómo varían los resultados según la década, qué diferencias existen entre los años con Mundial y sin Mundial, qué clubes y posiciones aparecen con mayor frecuencia y cómo fue evolucionando la competencia entre Messi y Cristiano Ronaldo.

Finalmente, el *wireframe* nos permitió ordenar todos estos contenidos para que la historia tuviera una continuidad. Comenzamos con una introducción al premio y sus principales características, para luego avanzar hacia el análisis de la Champions League, la influencia de los mundiales y el protagonismo de Messi y Cristiano Ronaldo, antes de llegar a las conclusiones.

La implementación de la webstory reunió ese trabajo de investigación, redacción y diseño en una plataforma adaptable a distintos dispositivos. El objetivo fue que los textos y las visualizaciones funcionaran en conjunto, permitiendo que el lector pudiera explorar los datos por su cuenta, pero sin perder de vista la pregunta central del proyecto: ¿realmente la Champions League es tan determinante para ganar el Balón de Oro?

## Uso de Inteligencia Artificial

El principal uso de IA durante la entrega fue para elaborar los scripts de Google Colab y así lograr los gráficos que teníamos en mente desde un inicio.

Además, utilizamos inteligencia artificial para elaborar la página, con Google AI Studio, y para mejorar la redacción y corregir la ortografía de los textos que aparecen en ella.

No tuvimos mayores complicaciones, pero fuimos arreglando la página web original que nos entregó Google AI Studio, cambiando gráficos, colores de palabras y datos erróneos.

### Prompts utilizados

A continuación, los prompts utilizados para llegar al resultado final de la página:

**1. Implementación inicial de la Webstory**

> Implementa mi historia sobre (el Balón de Oro) con el boceto adjunto. Sigue su orden. Usa el título (70 podios), la bajada (La Champions no manda por sí sola en la historia del Balón de Oro) y mis párrafos enviados en el documento (A) según corresponda y si falta algo, rellena con algo que tenga sentido.
>
> Crea gráficos basándote en el orden del boceto y cita a France Football. Conserva los valores, las etiquetas y las unidades. Pregúntame si falta algún dato.
>
> Aplica mi guía de marca de colores (colores, tipografía y estilo de los gráficos). Entrega un index.html que abra por sí solo en el navegador, con CSS y JavaScript integrados, sin React, servidor ni claves de API.

**2. Eliminación de gráficos**

> Elimina estos gráficos.

**3. Reemplazo de artículo**

> Este article reemplázalo por el que adjunté.

**4. Corrección de información**

> Elimina este cuadro, ya que ese Balón de Oro no contabiliza el Mundial.

**5. Correcciones de texto y diseño**

> Cambia ese texto por: "En 2020 por primera y única vez se canceló la edición debido a la pandemia del COVID-19".
>
> Cambia el color de la palabra France Football al mismo del resto de palabras para que no se pierda en el fondo.