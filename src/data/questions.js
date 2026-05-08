// questions.js — 38 preguntas actualizadas desde NotebookLM "Examen Big Data"
// Pega este archivo en src/data/questions.js

export const TOPICS = [
  "Pipelines y ETL/ELT",
  "Modelo de datos y SQL",
  "NoSQL y escalabilidad",
  "Visualización y Power BI/DAX",
  "Casos prácticos",
];

export const QUESTIONS = [
  // ─── TEMA 0: Pipelines y ETL/ELT ───────────────────────────────────────────
  {
    t: 0,
    q: "¿En qué se diferencia un proceso ETL de un proceso ELT? Indica las ventajas que tiene cada uno.",
    hint: "Piensa en el orden de las letras: ¿cuándo ocurre la Transformación en cada uno?",
    a: `ETL (Extraer, Transformar, Cargar): Los datos se limpian y organizan antes de guardarlos en el destino.
Ventajas: Los datos llegan perfectamente limpios y el sistema de destino no necesita tanta potencia de cálculo.

ELT (Extraer, Cargar, Transformar): Los datos se guardan en crudo primero y se transforman después, usando la potencia del sistema donde se han guardado.
Ventajas: Es mucho más escalable, aprovecha toda la potencia de la nube y permite guardar los datos originales por si los necesitas en el futuro.`,
  },
  {
    t: 0,
    q: "¿Qué diferencia hay entre un Data Lake y un Data Warehouse?",
    hint: "Uno almacena todo en bruto tal como llega; el otro solo guarda lo ya procesado y estructurado.",
    a: `Data Lake (Lago de datos): Es un almacén masivo donde se guardan los datos en bruto y sin definir, tal cual llegan.

Data Warehouse (Almacén de datos): Es un sistema más reducido donde se guardan datos que ya han sido procesados, limpiados y estructurados de forma relacional para que los negocios puedan consultarlos fácilmente.`,
  },
  {
    t: 0,
    q: "Señala las diferencias principales entre procesar datos en batch y streaming.",
    hint: "Uno acumula y procesa después en bloque; el otro procesa al instante a medida que llegan.",
    a: `Batch (por lotes): Acumula grandes volúmenes de datos durante un tiempo (horas, días) y los procesa todos de golpe en un momento programado. No es inmediato, pero es más barato y fácil de escalar.

Streaming (en tiempo real): Procesa los datos inmediatamente a medida que se van generando. Es continuo y ofrece resultados al instante (baja latencia), ideal para urgencias, aunque es más complejo y costoso de mantener.`,
  },
  {
    t: 0,
    q: "¿Qué problemas técnicos pueden aparecer en sistemas de streaming?",
    hint: "Piensa en lo que implica mantener un procesamiento continuo sin parar nunca.",
    a: `Son sistemas más complejos y costosos, ya que requieren una infraestructura potente y constante para poder procesar la información de forma continua y sin retrasos (baja latencia).`,
  },
  {
    t: 0,
    q: "¿Qué problema resuelve el concepto de 'ventanas' (windows) en streaming?",
    hint: "Los datos en streaming nunca dejan de llegar... ¿cómo calculas métricas sobre algo infinito?",
    a: `Como en streaming los datos nunca dejan de llegar, las ventanas resuelven el problema de cómo analizarlos.

Lo que hacen es agrupar ese flujo infinito en bloques de tiempo definidos (por ejemplo, "los últimos 10 minutos") para poder calcular métricas o lanzar alertas sobre ese periodo concreto.`,
  },
  {
    t: 0,
    q: "¿Qué retos nos podemos encontrar a la hora de integrar datos de distintas fuentes?",
    hint: "Piensa en formatos, calidad de los datos y diferencias de velocidad entre fuentes.",
    a: `Al intentar juntar información de distintos lugares, te puedes enfrentar a:

• Formatos distintos: mezclar archivos de texto, bases de datos, imágenes o audios.
• Datos "sucios": registros que llegan con errores, campos vacíos o clientes duplicados.
• Diferentes velocidades (heterogeneidad): unir datos que llegan al instante (streaming) con otros que llegan cada varios días (batch).`,
  },
  {
    t: 0,
    q: "Enumera las etapas típicas que nos encontramos en un pipeline de datos.",
    hint: "Son 5 pasos que van desde que el dato entra hasta que se consume.",
    a: `El viaje que hace el dato se divide en 5 pasos:

1. Ingesta: recoger los datos de las distintas fuentes (aplicaciones, sensores, etc.).
2. Procesamiento: decidir si se procesan por lotes (batch) o al instante (streaming).
3. Transformación: limpiar, ordenar y cruzar la información.
4. Almacenamiento: guardar los datos listos en un almacén (Data Lake o Data Warehouse).
5. Explotación: usar esos datos en gráficos, informes o inteligencia artificial.`,
  },
  {
    t: 0,
    q: "¿Qué función tiene un orquestador?",
    hint: "Piensa en un director de orquesta que coordina todas las piezas del pipeline.",
    a: `Es como el "director de orquesta" de los datos. Se encarga de coordinar y automatizar todo el pipeline:
• Define qué tarea va primero y qué va después.
• Controla que no haya errores.
• Reinicia el proceso automáticamente si algo falla.

Ejemplos: Apache Airflow, Prefect, Dagster.`,
  },

  // ─── TEMA 1: Modelo de datos y SQL ─────────────────────────────────────────
  {
    t: 1,
    q: "¿Cuál es la diferencia entre modelo estrella y modelo snowflake? Pon un ejemplo de cuándo usarías cada uno.",
    hint: "Uno es más plano y rápido de consultar; el otro está más normalizado pero es más complejo.",
    a: `Modelo Estrella: Tiene una tabla de hechos central conectada a tablas de dimensiones desnormalizadas (toda la descripción agrupada en una sola tabla). Es sencillo, intuitivo y rápido.
→ Úsalo cuando necesitas algo fácil de implementar y las consultas rápidas son prioritarias.

Modelo Snowflake (Copo de Nieve): Similar al estrella, pero las dimensiones se dividen en subdimensiones más pequeñas para evitar redundancias.
→ Úsalo en entornos complejos donde prefieras ahorrar espacio y tener la información muy estructurada, aunque las consultas sean más lentas.`,
  },
  {
    t: 1,
    q: "Define la diferencia entre clave primaria (PK) y clave foránea (FK).",
    hint: "Una identifica de forma única dentro de su tabla; la otra conecta con otra tabla.",
    a: `Clave Primaria (PK): Es la identificación única de un registro dentro de su propia tabla (como si fuera el DNI de ese dato). No puede repetirse ni ser nulo.

Clave Foránea (FK): Es una referencia a la clave primaria de otra tabla diferente, y sirve para conectar y crear relaciones entre ambas.`,
  },
  {
    t: 1,
    q: "¿Qué es una tabla de hechos y qué tipo de datos contiene?",
    hint: "Es la tabla central del modelo dimensional. ¿Qué tipo de valores almacena?",
    a: `Es la tabla central en un modelo dimensional y contiene las métricas numéricas (datos medibles y cuantitativos) del negocio.

Se rodea de tablas de dimensiones que le dan contexto (quién, cuándo, dónde, qué).

Ejemplos de métricas: importe de venta, unidades vendidas, coste de envío.`,
  },
  {
    t: 1,
    q: "Diseña la base de datos para una clínica dental que gestiona pacientes, dentistas, citas, tratamientos, facturas y pagos. Identifica entidades principales, atributos y relaciones, indicando la cardinalidad.",
    hint: "Sigue la cadena: paciente → cita ← dentista / cita ↔ tratamiento → factura → pagos.",
    a: `Entidades y atributos:
• Paciente: ID_Paciente (PK), Nombre, Teléfono.
• Dentista: ID_Dentista (PK), Nombre, Especialidad.
• Tratamiento: ID_Tratamiento (PK), Descripción, Precio.
• Cita: ID_Cita (PK), Fecha, ID_Paciente (FK), ID_Dentista (FK).
• Factura: ID_Factura (PK), Fecha, Total, ID_Cita (FK).
• Pago: ID_Pago (PK), Fecha, Monto, ID_Factura (FK).

Relaciones y cardinalidad:
• Un Paciente tiene muchas Citas (1:N).
• Un Dentista atiende muchas Citas (1:N).
• Una Cita tiene muchos Tratamientos y un Tratamiento puede estar en muchas Citas (N:M → tabla intermedia Cita_Tratamiento).
• Una Cita genera una o varias Facturas (1:N).
• Una Factura puede tener varios Pagos a plazos (1:N).`,
  },
  {
    t: 1,
    q: "Diseña el modelo de datos para una plataforma de cursos online que gestiona usuarios, cursos, lecciones, matrículas, progreso, quizzes y entregas. Identifica entidades, atributos y relaciones con cardinalidades.",
    hint: "Sigue la cadena: usuario ↔ matrículas ↔ curso → lección → quiz → entrega.",
    a: `Entidades y atributos:
• Usuario: ID_Usuario (PK), Nombre, Rol (Estudiante/Profesor).
• Curso: ID_Curso (PK), Título, ID_Profesor (FK).
• Lección: ID_Lección (PK), Título, ID_Curso (FK).
• Matrícula: ID_Matrícula (PK), ID_Usuario (FK), ID_Curso (FK), Progreso_Porcentaje.
• Quiz: ID_Quiz (PK), Preguntas, ID_Lección (FK).
• Entrega: ID_Entrega (PK), Calificación, ID_Usuario (FK), ID_Quiz (FK).

Relaciones y cardinalidad:
• Un Usuario (profesor) crea muchos Cursos (1:N).
• Usuarios y Cursos tienen relación N:M resuelta con la tabla Matrícula.
• Un Curso contiene muchas Lecciones (1:N).
• Una Lección tiene varios Quizzes (1:N).
• Un Usuario realiza muchas Entregas sobre los Quizzes (1:N).`,
  },
  {
    t: 1,
    q: "Escribe una consulta SQL que muestre los clientes que han realizado al menos un pedido con un importe total superior a 1.000€.\nTablas: clientes(id, nombre), pedidos(id, id_cliente, fecha), lineas_pedido(id_pedido, cantidad, precio_unitario)",
    hint: "Necesitas unir 3 tablas con JOIN, agrupar con GROUP BY y filtrar el agregado con HAVING.",
    a: `SELECT c.nombre
FROM clientes c
JOIN pedidos p ON c.id = p.id_cliente
JOIN lineas_pedido lp ON p.id = lp.id_pedido
GROUP BY c.id, c.nombre, p.id
HAVING SUM(lp.cantidad * lp.precio_unitario) > 1000;`,
  },
  {
    t: 1,
    q: "Escribe una consulta SQL que muestre los alumnos que están matriculados en más de 3 asignaturas.\nTablas: alumnos(id, nombre), matriculas(id_alumno, id_asignatura)",
    hint: "JOIN + GROUP BY + HAVING con COUNT.",
    a: `SELECT a.nombre
FROM alumnos a
JOIN matriculas m ON a.id = m.id_alumno
GROUP BY a.id, a.nombre
HAVING COUNT(m.id_asignatura) > 3;`,
  },
  {
    t: 1,
    q: "Escribe una consulta que muestre el nombre del producto, el nombre de la categoría y su precio, solo para aquellos productos cuyo precio sea superior al precio medio de su propia categoría.\nTablas: productos(id, nombre, id_categoria, precio), categorias(id, nombre)",
    hint: "Necesitas una subconsulta correlacionada en el WHERE que calcule el AVG de cada categoría.",
    a: `SELECT p.nombre, c.nombre AS categoria, p.precio
FROM productos p
JOIN categorias c ON p.id_categoria = c.id
WHERE p.precio > (
  SELECT AVG(precio)
  FROM productos p2
  WHERE p2.id_categoria = p.id_categoria
);`,
  },
  {
    t: 1,
    q: "Escribe una consulta que devuelva el nombre de los vendedores que han conseguido una facturación total superior a 50.000 y el total facturado.\nTablas: vendedores(id, nombre), ventas(id, id_vendedor, fecha), lineas_venta(id_venta, cantidad, precio_unitario)",
    hint: "JOIN de 3 tablas + GROUP BY + HAVING con SUM del producto cantidad × precio.",
    a: `SELECT v.nombre, SUM(lv.cantidad * lv.precio_unitario) AS total_facturado
FROM vendedores v
JOIN ventas ve ON v.id = ve.id_vendedor
JOIN lineas_venta lv ON ve.id = lv.id_venta
GROUP BY v.id, v.nombre
HAVING total_facturado > 50000;`,
  },
  {
    t: 1,
    q: "Explica la diferencia entre INNER JOIN y LEFT JOIN, e indica en qué casos usarías cada uno.",
    hint: "¿Qué ocurre con las filas de la tabla izquierda que no tienen coincidencia en la derecha?",
    a: `INNER JOIN: Devuelve solo las filas que coinciden en ambas tablas.
→ Úsalo cuando quieras ver solo los registros que tienen relación. Ej: ver solo los clientes que tienen un pedido registrado.

LEFT JOIN: Devuelve todas las filas de la primera tabla, con sus coincidencias de la segunda si existen (NULL si no hay match).
→ Úsalo cuando necesites todos los registros principales aunque no tengan relación. Ej: ver todos los clientes, tengan o no pedidos.`,
  },
  {
    t: 1,
    q: "Explica la diferencia entre COUNT(*), COUNT(columna) y COUNT(DISTINCT columna).",
    hint: "¿Cómo trata cada variante los valores NULL y los duplicados?",
    a: `COUNT(*): Cuenta absolutamente todas las filas de una tabla, incluyendo aquellas con valores vacíos (nulos).

COUNT(columna): Cuenta solo las filas donde esa columna específica tenga algún dato (ignora los vacíos/nulos).

COUNT(DISTINCT columna): Cuenta cuántos datos diferentes o únicos existen en esa columna, sin sumar los repetidos ni los vacíos.`,
  },
  {
    t: 1,
    q: "¿Cuál es la relación entre las funciones de agregación y la cláusula GROUP BY?",
    hint: "¿Sobre qué actúan exactamente SUM, AVG, COUNT... cuando hay un GROUP BY?",
    a: `GROUP BY agrupa filas con el mismo valor (por ejemplo, agrupar ventas por "nombre de cliente").

Las funciones de agregación (como SUM o COUNT) se ejecutan sobre esos grupos para devolver un cálculo único por cada categoría. Ej: la suma total de lo gastado por cada cliente.

Sin GROUP BY, la agregación actuaría sobre toda la tabla como un único grupo.`,
  },

  // ─── TEMA 2: NoSQL y escalabilidad ─────────────────────────────────────────
  {
    t: 2,
    q: "¿Qué es una base de datos NoSQL y qué problema resuelve frente a las bases de datos relacionales tradicionales?",
    hint: "Piensa en escalabilidad, estructura flexible y grandes volúmenes de datos.",
    a: `Son sistemas flexibles diseñados para gestionar grandes volúmenes de datos no estructurados o semiestructurados (JSON, gráficos, clave-valor), en lugar de usar las clásicas tablas de filas y columnas.

Problema que resuelven: surgieron para solucionar problemas de escala masiva, flexibilidad y alta disponibilidad que los sistemas relacionales tradicionales no podían soportar eficazmente.`,
  },
  {
    t: 2,
    q: "¿Qué significa que una base de datos sea escalable horizontalmente?",
    hint: "¿Qué diferencia hay entre añadir más servidores vs comprar uno más potente?",
    a: `Significa que para soportar más carga y rendimiento, la base de datos distribuye los datos y las peticiones entre múltiples servidores (nodos) adicionales que se suman al sistema.

Es diferente al escalado vertical de bases de datos SQL, que requiere comprar un servidor más grande y potente (tiene un techo claro y es más caro).`,
  },
  {
    t: 2,
    q: "Enumera y describe brevemente los cuatro grandes tipos de bases de datos NoSQL.",
    hint: "Clave-valor, columnas, documentos y... el cuarto trabaja con nodos y relaciones.",
    a: `1. Clave-valor: asigna a cada dato un identificador único (clave) vinculado a su información (valor). Ej: Redis.

2. Columnas: agrupa y almacena la información por columnas en lugar de filas, lo que acelera el cálculo y análisis masivo. Ej: Cassandra.

3. Documentos: guarda los datos como archivos flexibles y estructurados (JSON/BSON), sin necesitar un esquema fijo. Ej: MongoDB.

4. Gráficos: almacena la información como nodos (objetos) conectados por aristas (relaciones), ideal para ver cómo interactúan los datos. Ej: Neo4j.`,
  },
  {
    t: 2,
    q: "Describe cómo funciona una base de datos clave-valor e inventa tres ejemplos de claves y valores que podrían almacenarse en una aplicación de e-commerce.",
    hint: "La clave es el identificador único; el valor puede ser cualquier cosa: texto, número, JSON, lista...",
    a: `Funciona como un diccionario muy rápido: usas un identificador único e irrepetible (la clave) para recuperar su información asociada (el valor, que puede tener cualquier formato).

Ejemplos e-commerce:
• Clave: "usuario_101" → Valor: {"nombre": "Ana", "edad": 28}
• Clave: "carrito_55"  → Valor: ["teclado", "ratón", "monitor"]
• Clave: "pedido_21"   → Valor: {"cliente": "usuario_101", "fecha": "2025/10/10"}`,
  },
  {
    t: 2,
    q: "¿Qué es el sharding y en qué se diferencia de la replicación?",
    hint: "Uno divide los datos en trozos distintos; el otro hace copias idénticas.",
    a: `Sharding (particionado): divide tus datos en trozos y los reparte en diferentes servidores para que el sistema trabaje más rápido y sea más escalable. Cada nodo tiene datos DIFERENTES.

Replicación: crea copias exactas de tus datos en varios servidores para asegurar que no se pierdan si un servidor se rompe. Cada nodo tiene datos IDÉNTICOS.

Diferencia clave: el sharding sirve para ganar rendimiento repartiendo el peso; la replicación sirve para ganar seguridad y disponibilidad clonando la información.`,
  },
  {
    t: 2,
    q: "¿En qué escenarios usarías replicación, sharding o ambos a la vez?",
    hint: "¿Qué problema concreto resuelve cada uno? ¿Y si necesitas los dos beneficios?",
    a: `Replicación: cuando la seguridad es vital y necesitas que el sistema siempre esté disponible aunque haya fallos (alta tolerancia a fallos).

Sharding: cuando tienes volúmenes de datos tan gigantescos que un solo servidor no da abasto para procesarlos.

Ambos juntos: se combinan en los sistemas NoSQL modernos para obtener lo mejor de los dos mundos: un sistema masivo y rapidísimo (sharding) que no pierde datos si algo se rompe (replicación).`,
  },
  {
    t: 2,
    q: "Dado un sistema de streaming de vídeo que gestiona perfiles de usuario, historial de visualizaciones, recomendaciones personalizadas y métricas de reproducción en tiempo real: ¿qué tipo de NoSQL usarías para cada parte? Justifica.",
    hint: "Cada parte tiene una necesidad diferente: flexibilidad, velocidad, relaciones o analítica masiva.",
    a: `Perfiles de usuario → Documentos (MongoDB): ideal porque los perfiles son flexibles y cada usuario puede tener campos distintos (preferencias, fotos, métodos de pago).

Historial de visualizaciones → Columnas (Cassandra): al generar millones de registros, este modelo comprime mejor la información y permite analizar grandes franjas de tiempo rapidísimo.

Recomendaciones → Gráficos (Neo4j): perfecto para mapear relaciones complejas como "a los usuarios que les gustó X, también vieron Y".

Métricas en tiempo real → Clave-Valor (Redis): es la más veloz para leer y escribir contadores que no paran de actualizarse cada segundo.`,
  },

  // ─── TEMA 3: Visualización y Power BI/DAX ──────────────────────────────────
  {
    t: 3,
    q: "Dado un dataset con: Fecha, Cliente, Ciudad, Producto, Categoría, Unidades Vendidas, Precio Unitario, Ingreso Total — indica cuáles serían dimensiones y cuáles medidas, justificando tu elección.",
    hint: "Las dimensiones responden al quién/qué/cuándo/dónde; las medidas son valores numéricos acumulables.",
    a: `Dimensiones (el "contexto"): Fecha, Cliente, Ciudad, Producto, Categoría.
→ Son atributos de texto o fechas que sirven para filtrar, agrupar y entender el contexto de la venta.

Medidas (los "números"): Unidades Vendidas, Precio Unitario, Ingreso Total.
→ Son los valores cuantitativos y matemáticos sobre los que hacemos cálculos (sumas, promedios, etc.).`,
  },
  {
    t: 3,
    q: "Con el dataset: Fecha, Cliente, Canal de Venta, Importe Pedido, Descuento Aplicado, Coste Envío, Región — indica una medida relevante para un informe ejecutivo en Power BI, qué pregunta de negocio responde y cómo se calcularía.",
    hint: "¿Cuánto gana realmente la empresa después de restar descuentos y costes de envío?",
    a: `1. Medida relevante: Ingreso Neto.

2. Pregunta que responde: ¿Cuánto dinero real entra en caja una vez descontadas las promociones y los gastos logísticos?

3. Cálculo a alto nivel:
SUM(Importe Pedido) - SUM(Descuento Aplicado) - SUM(Coste Envío)

Se implementaría como medida DAX para que interactúe con los filtros del dashboard en tiempo real.`,
  },
  {
    t: 3,
    q: "Imagina que necesitas mostrar la evolución diaria del número de usuarios activos de una aplicación durante un año. ¿Qué tipo de gráfico elegirías y por qué?",
    hint: "¿Qué gráfico es el estándar para mostrar cómo evoluciona algo a lo largo del tiempo?",
    a: `Gráfico de líneas.

Es el estándar visual más intuitivo y efectivo para mostrar tendencias continuas a lo largo del tiempo. El eje X representa los días del año y la línea muestra la evolución de izquierda a derecha.

Permite detectar fácilmente picos, caídas y patrones estacionales.`,
  },
  {
    t: 3,
    q: "Quieres analizar la distribución de los importes de los pedidos para detectar pedidos muy altos o muy bajos. ¿Qué gráfico elegirías y por qué?",
    hint: "¿Qué gráfico muestra dónde se concentran los valores y expone claramente los valores extremos?",
    a: `Gráfico de caja (boxplot) o histograma.

Ambos muestran perfectamente dónde se concentra el grueso de los pedidos y revelan de un vistazo los valores atípicos.

• Boxplot: más directo para detectar outliers (muestra mediana, cuartiles y extremos).
• Histograma: complementa mostrando la distribución completa por intervalos.`,
  },
  {
    t: 3,
    q: "Quieres comparar el número de incidencias abiertas y cerradas por mes. ¿Qué gráfico elegirías y por qué?",
    hint: "Tienes dos categorías que comparar dentro de cada periodo de tiempo.",
    a: `Gráfico de columnas agrupadas.

Permite poner la barra de incidencias "abiertas" justo al lado de las "cerradas" para cada mes, haciendo que la comparación visual sea inmediata.

Alternativa: barras apiladas si también quieres ver el total mensual de incidencias de un vistazo.`,
  },
  {
    t: 3,
    q: "Escribe una medida en DAX que devuelva el valor de la venta total del mes con mayores ventas dentro del año seleccionado.",
    hint: "Necesitas iterar sobre cada mes, calcular el total y devolver el máximo. Funciones: MAXX, VALUES, CALCULATE, SUM.",
    a: `MAXX(
    VALUES(Calendario[Mes]),
    CALCULATE(SUM(Ventas[Importe]))
)

MAXX itera sobre cada mes del año seleccionado, calcula el SUM de ventas para ese mes y devuelve el valor máximo encontrado.`,
  },
  {
    t: 3,
    q: "Escribe una medida DAX que calcule el ticket medio por cliente.",
    hint: "Total de ventas dividido entre el número de clientes únicos. Usa DIVIDE para evitar errores.",
    a: `DIVIDE(
    SUM(Ventas[Importe]),
    DISTINCTCOUNT(Ventas[ID_Cliente])
)

DIVIDE es más seguro que el operador / porque maneja automáticamente la división por cero (devuelve BLANK en lugar de error).
DISTINCTCOUNT cuenta el número de clientes únicos que han realizado alguna compra.`,
  },
  {
    t: 3,
    q: "Haz un análisis sobre las conclusiones que puedes sacar a partir del dashboard (rendimiento general, balance de categorías, tendencias, decisiones de negocio).",
    hint: "Observa los números clave, las tendencias del gráfico de líneas, el reparto por categorías y el mapa geográfico.",
    a: `Rendimiento general:
• Ventas totales: 325.000 | Beneficio total: 65.000 | Clientes: 8.500 | Margen: 20%.

Tendencias:
• El gráfico de líneas muestra picos claros en agosto (fin de verano) y octubre (otoño), que son los meses de mayor facturación.

Balance de categorías:
• Categoría dominante: Ropa de Mujer (producto estrella).
• Le sigue Ropa de Hombre.
• Calzado y Accesorios tienen el menor rendimiento.

Decisiones de negocio recomendadas:
• Inventario y Marketing: asegurar stock de Ropa de Mujer; crear promociones cruzadas para impulsar Accesorios.
• Estacionalidad: concentrar publicidad antes de agosto y octubre; reforzar personal y logística en esos picos.
• Geografía: dirigir anuncios a las regiones con menos ventas y a los rangos de edad más representativos.
• Resumen: negocio rentable con margen sólido del 20%, muy dependiente de Ropa de Mujer y con estacionalidad marcada en verano-otoño.`,
  },

  // ─── TEMA 4: Casos prácticos ────────────────────────────────────────────────
  {
    t: 4,
    q: "Una empresa de logística recibe señales GPS de sus vehículos cada pocos segundos y quiere: (1) mostrar en un mapa la ubicación en vivo y alertas de retraso, y (2) calcular cada noche métricas de rendimiento (kms/día, puntualidad, rutas más eficientes). Explica qué iría por streaming y qué por batch, justificando por qué.",
    hint: "Lo urgente e inmediato va por streaming; lo que puede esperar y se procesa en bloque va por batch.",
    a: `Streaming → Mapa en vivo y alertas de retraso:
Se usa streaming porque se necesita procesar la información de forma continua y con respuesta inmediata (latencia muy baja) para actuar al momento ante incidencias.

Batch → Métricas nocturnas de rendimiento:
Se usa batch porque no requiere inmediatez. Es más barato y escalable acumular los datos de todo el día y procesarlos de golpe en un horario programado (por la noche).`,
  },
  {
    t: 4,
    q: "Un banco procesa pagos con tarjeta y quiere: (1) bloquear o marcar operaciones con posible fraude en milisegundos, y (2) generar mensualmente reportes regulatorios y análisis de riesgo. Explica qué partes deberían gestionarse en streaming y cuáles en batch.",
    hint: "¿Cuánta latencia permite el fraude? ¿Y los reportes mensuales?",
    a: `Streaming → Bloquear alertas de fraude en milisegundos:
Al ser un caso crítico, se procesan los datos a medida que se generan para ofrecer una respuesta al instante. No se puede esperar.

Batch → Reportes regulatorios mensuales y análisis de riesgo:
Se acumula un gran volumen de información durante todo el mes para analizarlo de una sola vez en una fecha programada. El batch es más eficiente y económico para esto.`,
  },
  {
    t: 4,
    q: "Una cadena de restaurantes recibe pedidos en tiempo real desde la app (evento por evento) y un Excel semanal del proveedor con precios e ingredientes. Diseña un pipeline end-to-end completo explicando ingesta, procesamiento, transformación, almacenamiento y explotación.",
    hint: "Tienes dos fuentes con velocidades muy distintas. El pipeline debe ser híbrido (streaming + batch).",
    a: `Para este caso se usarían AMBOS, ya que los datos llegan a distintas velocidades.

Ingesta:
• App en tiempo real → captura evento por evento mediante APIs (streaming).
• Excel semanal del proveedor → recogida como fichero externo (batch).

Procesamiento:
• Streaming para procesar los eventos de la app al instante.
• Batch para procesar el Excel una vez a la semana.

Transformación:
• Limpiar formatos y eliminar errores.
• Cruzar datos (ej. calcular el coste de cada pedido con los precios del proveedor).

Almacenamiento:
• Guardar la información limpia y estructurada en un Data Warehouse central.

Explotación:
• Dashboards de ventas en tiempo real.
• Informes financieros periódicos.
• Modelos predictivos de demanda.`,
  },
];
