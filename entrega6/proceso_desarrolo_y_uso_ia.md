**Proceso de desarrollo y uso de IA "70 Podios"**

1\. Síntesis del proceso completo de desarrollo

El proyecto se desarrolló a lo largo de cinco etapas metodológicas consecutivas:

Investigación y recolección de datos: Definición del objeto de estudio (70 ediciones del Balón de Oro entre 1956 y 2025, excluyendo 2020 y ajustando el ciclo de Qatar 2022) y estructuración de la base de datos en CSV con fuentes oficiales de France Football.

Prototipado y visualización: Análisis exploratorio de los datos y diseño de los gráficos estadísticos utilizando Python (con la librería Altair) en Google Colab.

Diseño de la información: Creación de la estructura narrativa, definición del recorrido del usuario, jerarquía tipográfica (Lora y Poppins), paleta de colores editorial (azul oscuro y acentos dorados) y maquetación en wireframes.

Implementación técnica: Desarrollo de la interfaz web responsiva utilizando HTML, CSS y JavaScript, apoyándose en herramientas de IA para optimizar la estructura de código, y posterior despliegue público mediante GitHub Pages.

Pruebas, correcciones y entrega final: Verificación cruzada de cifras, pruebas de diseño multidispositivo (escritorio y móvil), corrección de iteraciones visuales y cierre de la documentación.

2\. Especificación de la Webstory

Objetivo comunicativo: Cuestionar la idea convencional de que la Champions League es un factor determinante e indispensable para ganar el Balón de Oro, demostrando a través de 70 años de historia que el premio responde a dinámicas complejas, multifactoriales y que van cambiando según la época (incluyendo ligas nacionales, mundiales y rendimiento individual).

3\. Decisiones tomadas directamente por el equipo (Sin IA)

Si bien se utilizaron herramientas tecnológicas como apoyo técnico, las siguientes decisiones editoriales y de diseño fueron tomadas de manera autónoma y exclusiva por el equipo:

Definición y giro de la hipótesis: La decisión de pasar de una premisa inicial que buscaba consagrar la Champions a un enfoque crítico de "desmitificación" estadística.

Criterio metodológico: La exclusión deliberada de la edición suspendida de 2020 por la pandemia y la asignación del Mundial de Qatar 2022 al ciclo correspondiente de premiación.

Curaduría y limpieza del CSV: La validación manual de cada uno de los podios y ganadores históricos frente al registro oficial.

Estructura narrativa y jerarquía: Decidir qué gráficos se mantenían en la historia principal y cuáles se descartaban por dispersar el foco periodístico.

4\. Problemas encontrados, iteraciones y soluciones aplicadas

Durante el desarrollo del proyecto, el grupo enfrentó y resolvió los siguientes desafíos:

Alucinación de datos en prototipos: En etapas iniciales, la IA intentó vincular erróneamente un Mundial en años donde no correspondía dentro del desglose automático. Solución: El equipo corrigió manualmente el CSV y forzó la estructura correcta de los datos.

Problemas de contraste visual: El nombre de la fuente principal (France Football) se perdía visualmente debido al fondo oscuro de la interfaz. Solución: Modificamos los estilos CSS para unificar la tipografía y asegurar la legibilidad del texto.

Adaptación y maquetación responsiva: Asegurar que las visualizaciones complejas no se rompieran al ser vistas desde teléfonos móviles. Solución: Se ajustaron las propiedades de diseño adaptativo para priorizar tarjetas de lectura vertical en pantallas pequeñas.

5\. Pruebas y validación final

Antes del despliegue final en GitHub Pages, el equipo ejecutó las siguientes pruebas de calidad:

Verificación de cifras y fuentes: Cruce manual de los datos presentados en los gráficos interactivos con la base de datos oficial en CSV.

Revisión de enlaces y código: Validación de que los scripts de JavaScript operaran sin errores en consola y que la estructura en GitHub Pages cargara de manera óptima desde la carpeta correspondiente.

**6. Registro de prompts utilizados en Google AI Studio / Asistencia de IA**

**1. Implementación inicial de la Webstory**

Implementa mi historia sobre (el Balón de Oro) con el boceto adjunto. Sigue su orden. Usa el título (70 podios), la bajada (La Champions no manda por sí sola en la historia del Balón de Oro) y mis párrafos enviados en el documento (A) según corresponda y si falta algo, rellena con algo que tenga sentido. Crea gráficos basándote en el orden del boceto y cita a France Football. Conserva los valores, las etiquetas y las unidades. Pregúntame si falta algún dato. Aplica mi guía de marca de colores (colores, tipografía y estilo de los gráficos). Entrega un index.html que abra por sí solo en el navegador, con CSS y JavaScript integrados, sin React, servidor ni claves de API.

**2. Eliminación de gráficos**

Elimina estos gráficos.

**3. Reemplazo de artículo**

Este article reemplázalo por el que adjunté.

**4. Corrección de información**

Elimina este cuadro, ya que ese Balón de Oro no contabiliza el Mundial.

**5. Correcciones de texto y diseño**

Cambia ese texto por: "En 2020 por primera y única vez se canceló la edición debido a la pandemia del COVID-19". Cambia el color de la palabra France Football al mismo del resto de palabras para que no se pierda en el fondo.\
&#x20;Cambia este logo por el png agjunto del balon de oro real

Cambia este texto por "En 1956, el Balón de Oro nació como una apuesta editorial de France Football para elegir al mejor futbolista de Europa, enfocada en los clubes del continente y en el año calendario. Stanley Matthews inauguró el palmarés con 41 años, y muy pronto nombres como Alfredo Di Stéfano o Raymond Kopa evidenciaron los límites de esa regla. Di Stéfano, nacido en Buenos Aires y nacionalizado español, se convirtió en símbolo de una era dorada mientras grandes figuras de Sudamérica quedaban fuera de competencia por no jugar en clubes europeos o no tener pasaporte del continente."

Cambia este texto por "Durante casi cuatro décadas, el reglamento dejó fuera de la disputa a leyendas como Pelé o Diego Maradona. En 1995, abrir la puerta a futbolistas de cualquier nacionalidad que compitieran en clubes europeos transformó de golpe el panorama, ese mismo año George Weah (Liberia) se quedó con el trofeo y se convirtió en el primer ganador africano. A partir de ahí, el premio dejó de ser un asunto cerrado entre europeos y empezó a reflejar el flujo migratorio y de talento que ya movía a las ligas del continente."

Cambia este texto por "Más de una década después de la apertura de 1995, France Football dio un paso más, eliminando las restricciones de nacionalidad y de liga para que cualquier futbolista del mundo pudiera ser elegido, ampliando además el panel de votantes. El cambio acompañó la globalización definitiva de la televisión, las transmisiones y el seguimiento del fútbol."

Cambia este texto por "Por primera y única vez en su historia, el Balón de Oro no se entregó en 2020. La pandemia de COVID-19 paralizó las competencias, alteró formatos y obligó a suspender la gala, dejando un vacío singular en la serie de ediciones."

Cambia este texto por "Durante décadas, el Balón de Oro evaluó el rendimiento a lo largo del año calendario (de enero a diciembre), partiendo temporadas en dos y mezclando tramos dispares. En 2022, el premio ajustó su criterio a la temporada europea (de agosto a julio), evitando que un torneo jugado en diciembre o enero quedara partido entre dos ediciones distintas y acercando el jurado a la lógica de los calendarios de clubes y selecciones."

Cambia este texto por "Entre 2007 y 2023, Lionel Messi y Cristiano Ronaldo no solo acumularon 13 Balones de Oro (8 y 5, respectivamente), sostuvieron un nivel de presencia en la parte alta del ranking que desplazó a casi todos los demás. Sus caminos, sin embargo, no fueron idénticos, Cristiano tuvo un vínculo estrecho con las conquistas europeas del Real Madrid y el Manchester United, mientras Messi alternó años de tripletes o Champions con temporadas en las que su peso individual o el rendimiento con su selección sostuvieron su lugar incluso sin levantar la Orejona. Que dos futbolistas (Luka Modrić en 2018 y Karim Benzema en 2022) rompieran esa secuencia muestra que para interrumpir este duopolio tuvo que existir una combinación de títulos mayores, protagonismo decisivo y un momento de la temporada favorable."

Cambia este texto por "Hay años en que el fútbol de clubes parece quedar en suspenso durante unas semanas y todo se mide por lo que ocurre con la camiseta de la selección. En la serie de ganadores entre 1958 y 2023, los títulos de selección aparecen en el 41,2% de los ganadores en años de Mundial frente al 23,1% en años sin Mundial. Cuando un torneo internacional de selecciones concentra la atención (como ocurrió con Paolo Rossi en 1982, Zinedine Zidane en 1998, Fabio Cannavaro en 2006 o Lionel Messi en 2022), el impacto de ese recorrido puede pesar tanto o más que una campaña regular de liga o Champions."

En cada cuadro agrega una imagen del ganador a partir de los png adjuntos, los cuales llevan el nombre y año de cada ganador. Que cada imagen se ajuste al tamaño del cuadro.

Agrega la imagen de cada ganador en fila de detalle desplegable de las ediciones de 1956, 1957, 1958 y 1959 dentro del archivo de ganadores. A continuación te adjunto todas las imágenes con el nombre del ganador y año. Ajusta la imagen al tamaño del cuadro.

Agrega la imagen de cada ganador en fila de detalle desplegable de las ediciones de 1960, 1961, 1962, 1963, 1964, 1965, 1966, 1967, 1968 y 1969 dentro del archivo de ganadores. A continuacion te adjunto todas las imagenes con el nombre del ganador y año. Ajusta la imagen al tamaño del cuadro.

Agrega la imagen de cada ganador en fila de detalle desplegable de las ediciones de 1970, 1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978 y 1979 dentro del archivo de ganadores. A continuacion te adjunto todas las imagenes con el nombre del ganador y año. Ajusta la imagen al tamaño del cuadro.

Agrega la imagen de cada ganador en fila de detalle desplegable de las ediciones de 1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988 y 1989 dentro del archivo de ganadores. A continuacion te adjunto todas las imagenes con el nombre del ganador y año. Ajusta la imagen al tamaño del cuadro.

Agrega la imagen de cada ganador en fila de detalle desplegable de las ediciones de 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998 y 1999 dentro del archivo de ganadores. A continuacion te adjunto todas las imagenes con el nombre del ganador y año. Ajusta la imagen al tamaño del cuadro.

Agrega la imagen de cada ganador en fila de detalle desplegable de las ediciones de 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009 dentro del archivo de ganadores. A continuacion te adjunto todas las imagenes con el nombre del ganador y año. Ajusta la imagen al tamaño del cuadro.

Agrega la imagen de cada ganador en fila de detalle desplegable de las ediciones de 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019 dentro del archivo de ganadores. A continuacion te adjunto todas las imagenes con el nombre del ganador y año. Ajusta la imagen al tamaño del cuadro.

Agrega la imagen de cada ganador en fila de detalle desplegable de las ediciones de 2021, 2022, 2023, 2024 y 2025 dentro del archivo de ganadores. A continuacion te adjunto todas las imagenes con el nombre del ganador y año. Ajusta la imagen al tamaño del cuadro.

Reemplaza Top/Podio por Top 5.

Cambia ese texto por "¿Qué necesita un futbolista para ganar el Balón de Oro? Los 70 años de historia del premio permiten revisar el peso de los títulos, el rendimiento individual y las actuaciones con las selecciones."

Reemplaza este texto por "El Balón de Oro no se gana con una calculadora."

Reemplaza este texto por "Entre títulos, figuras y votaciones: las claves detrás de siete décadas de historia"

Reemplaza este texto por "Setenta años de votaciones archivadas por France Football muestran que ganar la Champions League no asegura el Balón de Oro. Al revisar los podios históricos, los datos permiten observar que los títulos nacionales también han tenido un papel importante, que los Mundiales pueden cambiar el rumbo de una votación y que más de la mitad de los ganadores del siglo XXI se han quedado con el premio sin levantar la 'orejona'.

Pero detrás de los números también hay historias que ayudan a entender cada elección. El Balón de Oro no responde a una fórmula exacta ni depende de un solo título. Su resultado está marcado por el criterio de quienes votan y por el contexto de cada temporada. Desde Stanley Matthews, premiado en 1956 sin haber conseguido títulos colectivos, hasta los años de dominio de Lionel Messi y Cristiano Ronaldo, la historia del premio muestra que no siempre existe una misma fórmula para elegir al mejor futbolista del mundo.”

Reemplaza este texto por "La Champions suma, pero no decide"

Reemplaza este texto por "En la era moderna, ganar la principal competición europea puede aumentar las opciones de llegar al podio. Sin embargo, los años 90 muestran que levantar la Champions no garantiza quedarse con el premio individual. Durante esa década, ninguno de sus campeones logró ganar el Balón de Oro en la misma temporada."

Reemplaza la pregunta por "El peso de los Mundiales", además reemplaza ese texto por "Cuando llega el turno de las selecciones, el rendimiento en un torneo corto puede cambiar la percepción sobre una temporada completa. Los casos de Fabio Cannavaro en 2006 y Lionel Messi en Qatar 2022 muestran cómo una actuación destacada en un Mundial puede tener un peso decisivo en la elección."

Reemplaza la pregunta por "El gol sigue marcando diferencias", además reemplaza ese texto por "La historia del premio también muestra una preferencia por los futbolistas ofensivos. Aunque jugadores como Xavi e Iniesta fueron protagonistas de una de las mejores generaciones del fútbol español, en 2010 terminaron detrás de Lionel Messi en la votación. Es una muestra de cómo el talento para marcar diferencias en ataque suele tener un lugar especial entre los criterios del jurado."

Debajo de este gráfico agrega el siguiente párrafo "Las barras muestran que casi siete de cada diez ganadores del Balón de Oro han sido delanteros. Detrás de esa cifra también aparecen algunos de los debates más recordados en la historia del premio. En 2010, Andrés Iniesta y Xavi Hernández fueron protagonistas del título mundial de España, pero ambos quedaron detrás de Lionel Messi en la votación. Una elección que volvió a poner en evidencia el peso que suele tener el rendimiento individual, especialmente en ataque, frente al aporte al juego colectivo.\
&#x20;Cuatro años antes, en 2006, Fabio Cannavaro rompió esa tendencia al convertirse en el segundo defensor en ganar el Balón de Oro, después de una destacada actuación en el Mundial de Alemania. Su triunfo mostró que, aunque los delanteros dominan históricamente el premio, las grandes actuaciones defensivas también pueden abrirse paso entre los ganadores."

Arriba de este gráfico agrega el siguiente párrafo "Entre 1956 y 1999, solo 10 de los 44 ganadores del Balón de Oro levantaron la Copa de Europa el mismo año. Durante esas décadas, el premio también reconoció a futbolistas cuyo principal mérito estuvo en sus actuaciones individuales o en el rendimiento con sus clubes y selecciones, como ocurrió con Stanley Matthews en 1956.&#x20;

El caso más llamativo llegó en los años 90: ninguno de los diez ganadores de esa década pertenecía al equipo que había conquistado la Copa de Europa en el mismo año. Figuras como Lothar Matthäus y Zinedine Zidane fueron reconocidas tras destacar con sus selecciones, mientras el fútbol italiano también tuvo un papel importante en las votaciones.

La tendencia cambió con el nuevo siglo. Entre 2000 y 2025, 11 de los 25 ganadores, un 44%, sí conquistaron la Champions League durante el mismo año. Su influencia en el premio aumentó, pero no llegó a convertirse en una condición indispensable: más de la mitad de los galardonados siguieron ganando sin levantar la copa."

Agrega en el footer de la página, de manera discreta y elegante, el siguiente texto: "Andrés Vidal, Vicente Tapia - Narración gráfica 2026-2" Mantén la estética visual actual del proyecto, respetando la tipografía, la paleta de colores y el diseño del sitio. Ubícalo en la parte inferior del footer, con un tamaño de letra pequeño pero legible y una alineación coherente con el resto de los elementos. No modifiques ningún otro texto, gráfico, sección ni elemento de la página. Conserva intacto el diseño y la funcionalidad actuales.

Cambia ese logo por el archivo adjunto.

Agrega este enlace en un hipervínculo que diga "Link de repositorio" que el texto respete la tipografía y colores.

Déjamelo en un archivo html, css y java.