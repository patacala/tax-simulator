# Tareas de la declaración individual

Cada texto de abajo es un encargo completo. Está escrito para dárselo a un agente de una vez. El anterior tiene que existir antes de empezar el siguiente. Las cifras de 2024 que ya viven en `lib/tax/constants.ts` se reutilizan. Cualquier cifra nueva tiene que ser la publicada por el IRS para 2024, con el año en el nombre, al lado de esas tablas. La salida sigue siendo una simulación, con el disclaimer que el proyecto ya usa.

## 1. El cálculo pasa a ser un expediente

Hoy `calculateTax` en `lib/tax/calculator.ts` recibe todo el hogar y devuelve un desglose. La pantalla `app/tax-simulator/page.tsx` lo guarda en memoria y, al cerrar, desaparece. `/api/simulations` ya sabe escribir la simulación, los dependientes, los W-2 y el resultado, pero el asistente no la llama.

Convierte ese cálculo en el expediente de una persona y un año. El año fiscal es un dato del expediente, no un import fijo. Las hojas tienen entrada, salida y una lista de hojas de las que dependen: salarios, AGI, deducción estándar, impuesto por tramos, créditos, retención y la diferencia que es reembolso o saldo. Desde esta tarea existen también la hoja de dependientes y la hoja de negocio. Si llegan vacías, no se ejecutan y no inventan cifras.

El asistente actual tiene que dar los mismos números que ya fijan las pruebas de `lib/tax/__tests__/calculator.test.ts`: soltero y conjunta, varios W-2, la deducción estándar de 2024, el crédito por hijo según la edad y los 500 dólares por el otro dependiente. Esas pruebas pasan contra el motor nuevo. Agrega casos con cero dependientes y con cero negocio.

Al terminar, la persona guarda el expediente, sale y lo vuelve a abrir para editarlo. El árbol que se persiste es el que la API ya usa. No agregues otros ingresos, OCR ni la comparación entre conjunta y separada.

## 2. El perfil arma la lista de papeles

El expediente ya se guarda. Ahora la persona responde un perfil corto: cuántos empleos, si tiene cuentas o inversiones, si tiene negocio, si tiene dependientes, si paga casa y si guarda la declaración del año anterior. Cada respuesta prende o apaga una fila en la lista de documentos esperados.

La lista no es un texto. Cada fila tiene tipo, estado y motivo. Los estados son esperado, recibido, confirmado y no aplica. Si la persona dice que no tiene negocio, las filas del negocio pasan a no aplica aunque antes hubiera subido un archivo: el archivo no se borra, deja de ser requisito. Si vuelve a decir que sí tiene negocio, esas filas regresan a su estado anterior.

Cambiar el perfil no puede romper el cálculo de salarios que ya funciona. La pantalla muestra la lista dentro del simulador, con lo que falta antes de calcular. Calcular con filas todavía en esperado queda bloqueado, y el mensaje dice cuál fila es. Agrega pruebas del cambio de perfil en los dos sentidos y de que un expediente sin negocio y sin dependientes solo exige los W-2.

## 3. Un W-2 entra por documento, no por teclado

Construye el tubo de documentos sobre la lista del perfil. La persona sube un PDF digital del W-2. El sistema guarda el archivo, calcula un hash y, si el mismo archivo ya estaba, no crea otro documento: avisa el duplicado.

Clasifica el archivo como W-2 o como desconocido. Si es W-2, extrae empleador, salarios de la casilla 1, retención federal de la casilla 2 y el identificador del empleado enmascarado a los últimos cuatro. Cada casilla lleva un valor y una confianza. La extracción lee la capa de texto del PDF. No dependas de una API de pago. Si el archivo es una imagen o la confianza de una casilla queda baja, el documento no se confirma solo: cae en una cola de revisión.

La pantalla de revisión muestra el valor extraído, deja corregirlo y solo al confirmar escribe el W-2 que el motor ya sabe sumar. Hasta esa confirmación el cálculo no ve esas cifras. Genera en las pruebas un PDF con capa de texto, con números que tú eliges y dejas escritos en el test, y demuestra el camino completo: subida, extracción, corrección de una casilla, confirmación y el mismo impuesto que si esos salarios se hubieran escrito a mano. Un segundo archivo idéntico no duplica el ingreso.

## 4. La validación cita el papel y la regla

Hasta aquí un campo confirmado entra al cálculo aunque el expediente esté incoherente. Agrega un motor de reglas aparte del cálculo y aparte del extractor. Cada regla devuelve severidad, el documento, el campo y una frase que una persona puede leer. Hay reglas que bloquean el cálculo y reglas que solo avisan.

Implementa al menos estas, con pruebas que fallen si la regla se invierte: la suma de las casillas 1 confirmadas es igual a los salarios de la hoja de ingreso; la retención negativa no existe; un W-2 confirmado sin empleador bloquea; una fila esperada que sigue vacía bloquea; un archivo duplicado avisa y no suma dos veces; un documento desconocido no alimenta ninguna hoja. Las reglas se declaran como datos, con un identificador estable, para que la siguiente forma se agregue sin reescribir el ejecutor.

La pantalla lista los bloqueos y los avisos antes del resultado. Si hay un bloqueo, el resultado no se muestra. Si la persona corrige la casilla en la revisión y vuelve a confirmar, la regla se vuelve a correr y el bloqueo desaparece sin recargar el expediente a mano.

## 5. El ingreso que no es salario

El expediente hoy solo suma W-2. Agrega el ingreso de una persona que también tiene cuentas, inversiones o un retiro, reutilizando el tubo de documento y el de reglas. Los papeles son 1099-INT, 1099-DIV, 1099-B, 1099-R y SSA-1099. Puede entrar por el mismo extractor de PDF con capa de texto o, si el PDF no se deja leer, por la cola de revisión con los campos vacíos para llenar. Nada llega a una hoja sin confirmación.

El interés y los dividendos ordinarios aumentan el ingreso. Los dividendos calificados y la ganancia de largo plazo no son un tramo más: se apilan encima del ingreso ordinario con la hoja publicada para 2024. La pérdida de capital que se resta de otro ingreso respeta el tope publicado de ese año y guarda el resto como arrastre dentro del expediente, sin usarlo todavía en otro año. La retención federal que venga en esos formularios se suma a los pagos, junto con la de los W-2. El Seguro Social gravable y la parte gravable del 1099-R salen de sus propias hojas, con las cifras de 2024 al lado de las tablas que ya existen.

Un expediente que solo tiene W-2 tiene que seguir dando el mismo resultado que antes. Escribe casos numéricos, con la aritmética comentada en el test, para un W-2 más dividendos calificados, para una venta con pérdida por encima del tope y para un Seguro Social con otro ingreso. Esos tres no pueden compartir el mismo número esperado.

## 6. Los dependientes son un bloque que puede venir vacío

La lista de dependientes ya existe como nombres y edades, y el crédito actual mira solo la edad. Ciérralo como módulo. Cero dependientes es una declaración completa: no corren el crédito por hijo, la parte reembolsable, el crédito de cuidado ni el EITC con hijo. El EITC de la persona sin hijo sí puede correr, con la tabla publicada de 2024 para quien no tiene hijo calificado.

Cuando hay personas, cada una se prueba antes de cualquier crédito. La prueba separa hijo calificado y pariente calificado usando parentesco, edad, meses en el hogar y si el titular lo mantuvo. Quien no pasa la prueba permanece en el expediente y no produce crédito, y la validación lo explica. Si otro contribuyente podría reclamarlo, el expediente lo marca y no lo cuenta dos veces: esta tarea no crea la otra declaración.

La parte reembolsable del crédito por hijo usa la fórmula publicada de 2024 y el ingreso del trabajo, que ahora puede incluir el salario y, si ya existe, todavía no el negocio. El crédito por hijo que ya estaba, incluidos el monto, la edad y el phase-out de `constants.ts`, no cambia de cifra. Cabeza de hogar solo se ofrece si hay una persona calificada; si la lista queda vacía y el estatus era ese, el expediente vuelve a soltero y lo dice. Prueba los cuatro caminos: sin dependientes, con un hijo que califica, con una persona que no califica y con el EITC sin hijo.

## 7. El negocio entra en la declaración de la persona

Agrega el bloque de negocio propio, que puede no existir. Si el perfil dice que no hay negocio, la hoja no corre. Si hay negocio, la persona confirma ingresos y gastos por categoría del Schedule C, a partir de un 1099-NEC, un 1099-K o un resumen de gastos. El extractor propone la categoría del gasto; la persona la confirma. Un gasto sin confirmar no baja la utilidad.

La utilidad confirmada entra al ingreso de la persona. Sobre ella se calcula el impuesto de trabajo por cuenta propia con las tasas y la base publicadas de 2024, y la mitad deducible baja el AGI. Después corre el QBI. Por debajo del umbral publicado es el veinte por ciento, limitado por el ingreso gravable. Por encima, respeta el tope de salarios pagados y de base de activos, y el negocio marcado como servicio especificado pierde el QBI cuando la ley de 2024 dice que lo pierde. Esas cifras van a `constants.ts` con el año en el nombre.

Una pérdida confirmada baja otro ingreso de la persona solo hasta donde la hoja lo permita y guarda el resto en el expediente. No prepares la declaración de una sociedad ni de una corporación. Un expediente de solo salarios no cambia. Prueba utilidad con QBI debajo del umbral, utilidad de servicio especificado por encima del umbral y una pérdida.

## 8. La persona dueña: sueldo y K-1 en la misma declaración

Esta tarea es el caso de quien tiene una empresa y aun así declara como persona. Entran dos papeles: el W-2 que la empresa le paga y el Schedule K-1 del 1065 o del 1120-S. No se prepara el formulario de la entidad. El K-1 puede confirmarse a mano si el PDF no se extrae bien; los campos que importan son el ingreso ordinario, los intereses y la información de la sección 199A que la persona confirma casilla por casilla.

El sueldo del W-2 sigue siendo salario. No entra a QBI. El ingreso ordinario del K-1 sí entra a QBI y se agrega con la utilidad del Schedule C si los dos existen. Varias actividades se suman en una sola hoja de QBI de la persona, no en una hoja por empresa. La retención del W-2 sigue yendo a pagos. Un código del K-1 que esta tarea no modele se guarda, se muestra como no aplicado y no mueve el impuesto.

Prueba tres expedientes: solo el sueldo de su empresa, sueldo más K-1, y Schedule C más K-1. En el segundo, el QBI no puede subir si aumentas el sueldo y dejas el K-1 quieto.

## 9. Deducciones, ajustes, pagos y el año anterior

La declaración todavía usa siempre la deducción estándar. Agrega la comparación contra el Schedule A y quédate con la mayor. Los papeles son el 1098, el impuesto de la propiedad, los recibos de donación, el 1098-E, el 1099-SA y el 5498-SA, más los comprobantes de pagos estimados. El tope de impuestos estatales y locales es el publicado para 2024. El interés estudiantil y la deducción de HSA usan los límites publicados de ese año, escritos junto a las otras tablas. Los pagos estimados se suman a la retención. Nada de esto entra sin confirmación.

La declaración del año anterior entra por el mismo tubo. De ella se confirman el AGI del año previo, el arrastre de pérdida de capital y el arrastre de pérdida de QBI. Esos tres números alimentan, por fin, los arrastres que las tareas 5 y 7 guardaron. Si el año anterior no está, los arrastres de este expediente no se inventan: se quedan en cero y la validación avisa.

Prueba que la deducción detallada gana cuando es mayor y pierde cuando es menor, que el tope de impuestos estatales se aplica, y que un arrastre de pérdida de capital del año anterior cambia el ingreso de este año. Un expediente sin estos papeles sigue en deducción estándar y da el mismo resultado de antes.

## 10. Escenarios, traza y la salida

El expediente ya calcula un año. Ahora la persona puede bifurcarlo. Un escenario es una copia del mismo expediente con una sola palanca distinta: el estatus, un dependiente de menos, o el negocio apagado. Editar el escenario no cambia el original.

La comparación entre conjunta y separada no es correr el mismo hogar dos veces. Cada ingreso confirmado y cada dependiente tienen un titular: la persona, el cónyuge o ambos. Al partir, lo que es de uno se queda en su declaración y lo compartido se reparte con la regla que dejes escrita y probada. Si un dependiente no tiene titular, la comparación se bloquea y lo dice.

Cada línea del 1040 simulado abre la hoja que la produjo y, desde la hoja, el campo del documento confirmado. Si una línea no tiene documento porque es una cifra calculada, la traza termina en la hoja y en sus entradas. La salida en PDF usa el texto de disclaimer que ya existe en el proyecto y se lee como simulación. Agrega el camino de copiar el texto, que la pantalla de resultados ya tenía, sobre el expediente guardado y no sobre el estado suelto de React.

Prueba un escenario que apaga el negocio y baja el impuesto, una partida conjunta contra separada donde el negocio es de un solo cónyuge, y una línea de salarios cuya traza llega a la casilla 1 del W-2 confirmado.
