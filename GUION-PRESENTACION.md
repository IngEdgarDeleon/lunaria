# Guion breve para presentar Lunaria

Este guion sirve como apoyo. Conviene explicarlo con palabras propias y hacer
una demostración corta de la aplicación después de la diapositiva 6.

## 1. Portada

Buenas tardes. Mi nombre es Georgina Elena, matrícula 22-MISN-2-019. Mi
proyecto se llama Lunaria y es una aplicación para registrar y comprender el
ciclo menstrual desde el celular.

## 2. Idea de la app

La usuaria registra cuándo comenzó su periodo y cuántos días duró. La
aplicación usa el historial para calcular el ciclo promedio, estimar el próximo
periodo y mostrar las fechas en un calendario.

## 3. Antecedentes y motivos

Muchas veces estas fechas se guardan en notas sueltas o se dejan a la memoria.
Eso dificulta ver la regularidad. Pensé que una aplicación móvil podía reunir
todo en una sola vista y hacerlo más fácil de consultar.

## 4. Público objetivo

Está dirigida a personas menstruantes que desean organizar sus fechas y
reconocer patrones personales. Es un apoyo de organización; no sustituye
orientación médica ni funciona como método anticonceptivo.

## 5. Justificación del diseño

Usé rosa y lavanda para crear una identidad cálida. Organicé la información en
tarjetas porque así cada tarea queda separada: ver el estado, guardar un
periodo, consultar el calendario y revisar el historial. Los colores permiten
entender el calendario rápidamente.

## 6. Funciones y demostración

El recorrido tiene tres partes: registrar, calcular y visualizar. En la
demostración puedo guardar una fecha, enseñar cómo cambia el resumen, navegar
entre meses y mostrar el historial.

## 7. Arquitectura

La interfaz está hecha con HTML, CSS y JavaScript y funciona como una PWA. Se
comunica con una API REST creada con Node.js y Express. En Railway los datos se
guardan en PostgreSQL; en la computadora se usa un archivo JSON. GitHub guarda
el código y Railway realiza el despliegue.

## 8. Modelo de negocio

El modelo es freemium y no usa anuncios. La versión gratuita conserva las
funciones principales. Lunaria Plus costaría RD$149 al mes e incluiría
recordatorios, tendencias, respaldo y reportes. También habría un plan anual de
RD$1,490.

## 9. Escalabilidad

Para el lanzamiento, Railway y PostgreSQL son suficientes. Si aumentan los
usuarios, se pueden separar los recordatorios, usar caché y guardar los reportes
en otro servicio. Para expansión regional se añadirían réplicas, monitoreo y
controles de privacidad más avanzados.

## 10. Proyección

Ahora existe un prototipo funcional. En doce meses se podrían agregar cuentas,
pagos, recordatorios y sincronización. Después se buscarían alianzas y una
expansión hacia otros mercados del Caribe.

## 11. Rentabilidad con 10,000 usuarios

El cálculo es un escenario académico. Si el 4% de 10,000 usuarios paga RD$149,
habría 400 suscriptores. El ingreso bruto anual sería RD$715,200. Restando
RD$340,000 de costos estimados, quedarían RD$375,200 antes de impuestos, con un
margen aproximado de 52%.

## 12. Cierre

Lunaria comenzó como una idea sencilla, pero permite demostrar diseño móvil,
programación, API, base de datos, despliegue y modelo de negocio en un solo
proyecto.

## Preguntas que podrían hacer

**¿Por qué no es una app nativa?**  
Porque una PWA permite usarla e instalarla desde Android o iPhone con una sola
base de código, lo que reduce el tiempo de desarrollo del prototipo.

**¿Los cálculos son exactos?**  
No. Son estimaciones basadas en el historial y pueden variar. La propia app
incluye esa advertencia.

**¿Dónde se guardan los datos?**  
Localmente se guardan en JSON para facilitar las pruebas. En Railway se usa
PostgreSQL para que permanezcan después de cada despliegue.

**¿Qué falta para una versión comercial?**  
Autenticación, cifrado y políticas de privacidad más completas, pagos,
recordatorios y pruebas con usuarios reales.
