# Ficha Técnica de la Base de Datos

* **Nombre del archivo:** `balon_de_oro_1956_2025_definitiva-v5(1).csv`
* **Cobertura temporal:** 1956 – 2025.
* **Unidad de observación:** Jugador clasificado entre los cinco primeros de una edición del Balón de Oro.
* **Total de registros:** 262 filas.
* **Total de variables:** 14 columnas.
* **Formato:** CSV.

## Variables Incorporadas

| Variable | Tipo de Dato | Descripción |
| :--- | :--- | :--- |
| **año** | Entero | Año de la edición del Balón de Oro (1956 a 2025). |
| **posicion** | Entero | Posición final obtenida por el jugador (1.º a 5.º). |
| **jugador** | Texto | Nombre y apellido del futbolista. |
| **nacionalidad** | Texto | Nacionalidad del jugador. |
| **posicion_cancha** | Texto | Posición del futbolista en el campo (delantero, mediocampista, defensor o arquero). |
| **club_en_ese_año** | Texto | Club al que pertenecía el jugador durante el período analizado. |
| **jugo_en_mas_de_un_club** | Entero | Indica si el futbolista militó en más de un club durante el año (1 = Sí, 0 = No). |
| **otros_clubes** | Texto | Registra otros clubes en los que militó durante el período. |
| **gano_champions** | Numérico | Indica si obtuvo la UEFA Champions League (1 = Sí, 0 = No). |
| **gano_liga_nacional** | Numérico | Indica si obtuvo un título de liga nacional (1 = Sí, 0 = No). |
| **gano_titulo_seleccion** | Numérico | Registra la obtención de títulos con la selección nacional. |
| **competicion_liga** | Texto | Identifica la competición nacional ganada por el futbolista. |
| **detalle_seleccion** | Texto | Especifica los logros y participaciones del jugador con su selección. |
| **otros_titulos** | Numérico | Cantidad de otros títulos colectivos registrados. |

## Observaciones

* La base comprende las ediciones del Balón de Oro entre 1956 y 2025.
* Se consideran los tres primeros lugares por edición entre 1956 y 1999, y los cinco primeros entre 2000 y 2025.
* La base contiene 262 registros correspondientes a futbolistas clasificados en esas posiciones.
* Algunas variables presentan valores vacíos, especialmente aquellas relacionadas con otros clubes y competiciones específicas.
* La variable `gano_titulo_seleccion` contiene valores 0, 1 y 2, por lo que se recomienda revisar su codificación antes de realizar análisis estadísticos.
* Los datos permiten comparar la presencia de títulos colectivos, clubes, nacionalidades y posiciones de juego entre los futbolistas mejor clasificados.