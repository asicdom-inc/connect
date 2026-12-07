# ASICDOM 

> **Portal institucional y transaccional de la Asociación de Ingeniería y Consultoría Dominicana (ASICDOM, Inc.)**
>
> Plataforma para organizar profesionales, consultores, empresas, instituciones, conocimiento, formación y oportunidades de consultoría y licitación.

**Documento:** Índice general del proyecto / Project Brief  
**Versión:** 1.0  
**Fecha:** diciembre de 2026  
**Organización:** Asociación de Ingeniería y Consultoría Dominicana (ASICDOM, Inc.)  
**Plataforma de desarrollo y despliegue:** Vercel  
**Repositorio:** completar al crear o vincular el repositorio GitHub  
**Dominio de referencia del proyecto:** https://asicdom.vercel.app

---

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Identidad y propósito institucional](#2-identidad-y-propósito-institucional)
3. [Objetivos del portal](#3-objetivos-del-portal)
4. [Usuarios y portales de acceso](#4-usuarios-y-portales-de-acceso)
5. [Módulos funcionales](#5-módulos-funcionales)
6. [Flujos principales](#6-flujos-principales)
7. [Licitaciones y oportunidades](#7-licitaciones-y-oportunidades)
8. [Arquitectura de información y navegación](#8-arquitectura-de-información-y-navegación)
9. [Administración institucional](#9-administración-institucional)
10. [Gobernanza documental y normativa](#10-gobernanza-documental-y-normativa)
11. [Requisitos transversales](#11-requisitos-transversales)
12. [Arquitectura técnica y despliegue](#12-arquitectura-técnica-y-despliegue)
13. [Seguridad, privacidad y trazabilidad](#13-seguridad-privacidad-y-trazabilidad)
14. [Hoja de ruta](#14-hoja-de-ruta)
15. [Estado y criterios de aceptación](#15-estado-y-criterios-de-aceptación)
16. [Estructura sugerida del repositorio](#16-estructura-sugerida-del-repositorio)
17. [Documentación institucional de referencia](#17-documentación-institucional-de-referencia)
18. [Principios de desarrollo](#18-principios-de-desarrollo)

---

## 1. Resumen ejecutivo

ASICDOM es una organizacion sin fines de lucro constituida en el año 2012 este es el portal digital mediante el cual ASICDOM organiza y conecta a los actores del ecosistema de ingeniería, consultoría y profesiones relacionadas. Su función es facilitar registros, formación, consulta de información institucional, publicación y participación en oportunidades, gestión documental y procesos de licitación.

El producto combina dos experiencias:

- **Portada institucional pública:** presenta la identidad, misión, ámbitos de actuación, órganos, normativa, servicios y canales de contacto de ASICDOM.
- **Portales de usuario por perfil:** ofrecen una experiencia y un espacio de trabajo adecuados al tipo de participante que accede al sistema.
- **Consola de gestión institucional:** permite a los responsables autorizados administrar registros, convocatorias, documentos, procesos, usuarios y contenidos.

El portal debe evolucionar desde una experiencia institucional informativa hacia una plataforma transaccional, con procesos digitales trazables y reglas diferenciadas por perfil.

### Principio rector

**Crear oportunidades profesionales mediante la organización del conocimiento y del mercado de consultoría.**

El Portal de ASICDOM no debe presentarse como una tienda ni como una empresa comercial. Es una infraestructura digital al servicio de los fines institucionales de ASICDOM. Los pagos, cuotas o tarifas que correspondan a registros, formación, publicaciones o gestión de procesos son mecanismos operativos de sostenibilidad y prestación de servicios institucionales.

---

## 2. Identidad y propósito institucional

### 2.1 Organización

**Asociación de Ingeniería y Consultoría Dominicana (ASICDOM, Inc.)**

ASICDOM articula y fortalece el ecosistema de ingeniería, consultoría y profesiones relacionadas a través de:

- Representación y defensa de intereses profesionales y empresariales.
- Registro y organización de profesionales, consultores y empresas consultoras.
- Formación, actualización y desarrollo de competencias.
- Producción, organización y difusión de conocimiento técnico.
- Desarrollo y administración de normas, reglamentos, directivas y resoluciones institucionales.
- Promoción de la calidad, la ética, la transparencia y las buenas prácticas.
- Organización de oportunidades de consultoría, proyectos, empleos y licitaciones.
- Cooperación nacional e internacional.
- Contribución a la infraestructura resiliente, la sostenibilidad y el desarrollo económico y social.

### 2.2 Cadena de valor

El portal debe facilitar la articulación progresiva de esta cadena:

**Profesional → Registro → Formación → Evaluación de competencias → Consultoría → Licitación → Proyecto → Empleo → Experiencia → Internacionalización.**

Cada etapa debe contar con requisitos, responsables, estados, documentos y mecanismos de seguimiento.

### 2.3 Marco institucional y aprobación de los Estatutos

Los **Estatutos Sociales de ASICDOM fueron aprobados por la Asamblea General de ASICDOM**, como órgano soberano de la Asociación. Corresponden a la edición de diciembre de 2012, revisión 2012.

En cuanto al reconocimiento y aprobación ante el Estado dominicano, el apartado **Marco Legal** del sitio institucional de ASICDOM (`https://asicdom.wordpress.com/marco-legal/`) consigna que los documentos de la Asociación fueron aprobados por la **Procuraduría General de la República (PGR)** y que ASICDOM fue aprobada mediante el **Decreto núm. 03-2013**. La misma publicación identifica:

- **Registro Nacional:** RNJ 0059542013.
- **Registro Jurisdiccional:** 005956092013.

Por tanto, el portal debe presentar los Estatutos como **aprobados por la Asamblea General** y reflejar el reconocimiento y los datos registrales ante el Estado dominicano conforme a la información institucional publicada por ASICDOM. No debe utilizar expresiones como «vigencia por validar», «antecedente histórico» o «pendiente de aprobación» para describir estos Estatutos.

La gestión de versiones, reformas, resoluciones y documentos posteriores tendrá como finalidad mantener la trazabilidad y el historial institucional, sin poner en duda la aprobación que ASICDOM ha comunicado.

---

## 3. Objetivos del portal

1. Centralizar el acceso digital a ASICDOM y sus servicios.
2. Crear registros estructurados de profesionales, consultores, empresas e instituciones.
3. Facilitar la identificación de capacidades y especialidades profesionales.
4. Publicar oportunidades de consultoría, empleo, proyectos y licitaciones.
5. Permitir la adquisición o solicitud de pliegos y documentos de procesos cuando corresponda.
6. Recibir y organizar consultas, expresiones de interés, propuestas y ofertas.
7. Gestionar programas de formación y actividades académicas.
8. Organizar la biblioteca institucional y la producción normativa.
9. Proporcionar herramientas de administración, supervisión y trazabilidad.
10. Facilitar la cooperación y la participación internacional.

### Resultados esperados

- Un directorio organizado de actores y capacidades.
- Un catálogo estructurado de servicios y programas.
- Un sistema de convocatorias y procesos de licitación.
- Expedientes digitales por usuario, empresa, institución y proceso.
- Un repositorio institucional consultable.
- Indicadores de actividad y gestión para la administración autorizada.

---

## 4. Usuarios y portales de acceso

La experiencia del portal debe variar según el perfil del usuario. La portada institucional será común, pero los accesos, paneles, formularios y permisos se adaptarán a cada perfil.

| Perfil | Ruta propuesta | Función principal |
|---|---|---|
| Profesionales y consultores | `/portal/profesionales` | Registro, perfil, especialidades, formación, oportunidades y propuestas. |
| Gobierno e instrumental gubernamental | `/portal/instrumental-gubernamental` | Registro institucional, necesidades, convocatorias, procesos y contratación de servicios. |
| ONG y fundaciones | `/portal/ong-fundaciones` | Registro, proyectos, necesidades de consultoría y procesos de contratación. |
| Empresas privadas | `/portal/empresas-privadas` | Registro empresarial, publicación de plazas, necesidades, licitaciones y selección de consultores. |
| Asociaciones y colegios profesionales | `/portal/asociaciones-profesionales` | Registro, cooperación, actividades y oportunidades para sus miembros. |
| Organismos internacionales y cooperación | `/portal/organismos-internacionales` | Cooperación, programas, proyectos, convocatorias y alianzas. |
| ASICDOM institucional | `/portal/asicdom-institucional` | Gestión de órganos, documentos, registros, programas y actividad institucional. |
| Comités y Comisiones | `/portal/comites-comisiones` | Expedientes, reuniones, actas, trabajos técnicos y producción documental. |

### Reglas generales de perfiles

- Un usuario podrá tener más de una relación institucional si las reglas del sistema lo permiten.
- La identidad de una persona y la de una organización deben modelarse por separado.
- La representación de una organización debe estar asociada a usuarios autorizados.
- Los permisos deben asignarse por rol y alcance, no solo por el tipo de pantalla.
- Los formularios de jurisdicción deben permitir seleccionar cualquier país. No limitar el sistema a República Dominicana y Ecuador.
- El portal no debe publicar direcciones físicas privadas. Los servicios se orientan a la atención en línea.

---

## 5. Módulos funcionales

### 5.1 Identidad, acceso y perfiles

- Registro de usuarios.
- Inicio y cierre de sesión.
- Recuperación de acceso.
- Perfil personal y profesional.
- Perfil de empresa o institución.
- Gestión de representantes y usuarios asociados.
- Roles, permisos y estados de cuenta.
- Preferencias de notificación.

### 5.2 Registro de profesionales y consultores

- Datos de identificación y contacto.
- Formación, títulos y especialidades.
- Experiencia y áreas de práctica.
- Documentos de respaldo.
- Áreas geográficas y disponibilidad.
- Historial de registros, actualizaciones y verificaciones.
- Vinculación con empresas consultoras y equipos de trabajo.

### 5.3 Registro de empresas consultoras

- Datos de la entidad.
- Actividad y áreas de especialización.
- Equipo profesional.
- Experiencia y proyectos.
- Documentación corporativa.
- Representantes autorizados.
- Servicios y capacidades.
- Estado del expediente y observaciones administrativas.

### 5.4 Registro de instituciones

Para instrumental gubernamental, gobiernos locales, ONG, fundaciones, asociaciones, colegios profesionales, organismos internacionales y entidades privadas:

- Identificación institucional.
- País y jurisdicción.
- Tipo de entidad.
- Representantes autorizados.
- Sectores y áreas de actuación.
- Necesidades y proyectos.
- Documentos institucionales.

### 5.5 Servicios y programas

Catálogo organizado de servicios institucionales, registros, publicaciones, programas formativos y actividades. Cada ficha debe indicar, según corresponda:

- Descripción y alcance.
- Público al que se dirige.
- Requisitos.
- Documentos necesarios.
- Procedimiento.
- Responsable institucional.
- Tarifas o cuotas aplicables, cuando estén aprobadas.
- Estado de disponibilidad.
- Formulario o canal de solicitud.

El catálogo debe presentar automáticamente todos los servicios documentados como procesos habilitados en línea. Cada servicio tendrá un estado operativo explícito.

### 5.6 Formación y ASICDOM Academia

- Catálogo de diplomados, cursos, talleres, seminarios y programas.
- Fichas académicas y requisitos.
- Inscripción y seguimiento.
- Materiales y documentos.
- Registro de participación.
- Evaluaciones y constancias, de acuerdo con las reglas institucionales aplicables.

Programa identificado en los antecedentes: **Diplomado Internacional de Licitaciones**, dirigido a personas que preparan procesos de licitación en el sector público, departamentos de licitaciones, costos y presupuestos de empresas privadas y consultores que participan en procesos nacionales e internacionales. Para que los usuarios de las licitaciones tengana acceso deberan presentar una habiliatacion que es el certificado del diplomado.

### 5.7 Oportunidades y convocatorias

- Publicación de oportunidades.
- Clasificación por sector, país, jurisdicción y tipo de participante.
- Fechas de apertura y cierre.
- Requisitos y documentos.
- Consultas y aclaraciones.
- Expresiones de interés.
- Postulaciones y seguimiento.
- Historial y resultados publicados.

### 5.8 Biblioteca y conocimiento institucional

- Normas ASICDOM.
- Reglamentos ASICDOM.
- Directivas ASICDOM.
- Resoluciones ASICDOM.
- Actas y documentos de Asamblea.
- Documentos de Comités y Comisiones.
- Publicaciones, manuales, guías y material académico.
- Asicpedia: definiciones y criterios técnicos vinculados a fuentes documentales de ASICDOM.

### 5.9 Comunicación y notificaciones

- Avisos del sistema.
- Comunicaciones por expediente.
- Notificaciones de cambios de estado.
- Recordatorios de fechas límite.
- Comunicaciones institucionales.
- Canal de acceso a la comunidad de WhatsApp: https://chat.whatsapp.com/Cqh6An9gQCWIkgqgNkQmXT?s=cl&p=a&iam=2

---

## 6. Flujos principales

### 6.1 Registro de profesional

1. Seleccionar el portal de profesionales.
2. Crear cuenta.
3. Completar información personal y profesional.
4. Añadir especialidades, experiencia y documentos.
5. Enviar el expediente.
6. Recibir confirmación y seguimiento.
7. Atender observaciones, si las hubiera.
8. Consultar el estado del registro.

### 6.2 Registro de empresa o institución

1. Seleccionar el perfil de organización.
2. Crear cuenta de acceso.
3. Completar datos institucionales.
4. Registrar representantes autorizados.
5. Añadir documentos y capacidades.
6. Enviar el expediente.
7. Consultar observaciones y estado.
8. Administrar usuarios vinculados una vez habilitados.

### 6.3 Participación en una oportunidad

1. Consultar el listado de oportunidades.
2. Filtrar por perfil, sector, país, jurisdicción y fecha.
3. Abrir la ficha de la oportunidad.
4. Revisar requisitos, pliego y calendario.
5. Solicitar o adquirir documentos cuando aplique.
6. Presentar consultas o manifestación de interés.
7. Enviar propuesta u oferta dentro del plazo.
8. Consultar notificaciones y estado del proceso.

### 6.4 Publicación de una convocatoria ASICDOM

1. El órgano o responsable autorizado propone la convocatoria.
2. Se prepara el expediente y los documentos.
3. Se revisan requisitos, calendario y condiciones.
4. La administración verifica que el expediente esté completo.
5. El responsable autorizado aprueba la publicación según las reglas aplicables.
6. Se publica y notifica a los perfiles destinatarios.
7. Se reciben consultas y propuestas.
8. Se registra el cierre y se conserva la trazabilidad del proceso.

### 6.5 Contratación de consultoría por una organización

1. La organización registra su necesidad.
2. Define alcance, entregables, requisitos y calendario.
3. ASICDOM o el responsable autorizado organiza el proceso correspondiente.
4. Se publica la oportunidad o se invita a participantes conforme al procedimiento.
5. Los consultores presentan propuestas.
6. Se evalúan conforme a criterios previamente publicados.
7. Se documenta la selección y el resultado.

---

## 7. Licitaciones y oportunidades

Las licitaciones son un componente central del portal, pero no el único.

### 7.1 Dos fuentes de oportunidades

**A. Procesos originados o convocados por ASICDOM**

ASICDOM podrá organizar convocatorias dirigidas a profesionales, consultores, empresas u otros participantes, con pliegos y condiciones que definan objeto, requisitos, calendario, entregables y forma de participación. Cuando corresponda, los participantes podrán solicitar o adquirir los documentos del proceso conforme a las condiciones publicadas.

**B. Procesos de otras instituciones**

El portal podrá difundir oportunidades de terceros, identificando claramente a la entidad convocante y enlazando la fuente oficial. La publicación de una oportunidad externa no significa que ASICDOM sea la entidad contratante siempre y cuando paguen una cuota para su publicación en asicdom y cumplan con las características exigidas por las normas asicdom.

### 7.2 Ámbitos de participación

- Profesionales y consultores independientes.
- Empresas privadas.
- Instrumental gubernamental y gobiernos locales.
- ONG y fundaciones.
- Asociaciones y colegios profesionales.
- Organismos internacionales y cooperación.

### 7.3 Tipos de proceso

- Licitación o concurso.
- Solicitud de propuestas.
- Contratación de consultoría.
- Convocatoria de empleo o plaza profesional.
- Selección de equipos técnicos.
- Solicitud de expresiones de interés.
- Convocatorias de formación o investigación.

### 7.4 Expediente mínimo de un proceso

- Código único.
- Entidad convocante.
- Tipo y objeto del proceso.
- País y jurisdicción.
- Perfil de participantes.
- Pliego o términos de referencia.
- Requisitos de participación.
- Criterios de evaluación.
- Calendario y fechas límite.
- Canal de consultas.
- Documentos y anexos.
- Registro de participantes.
- Historial de aclaraciones y modificaciones.
- Acta o constancia de cierre.
- Resultado y documentación de cierre, cuando proceda.

### 7.5 Estados sugeridos

`Borrador` → `En revisión` → `Aprobado para publicación` → `Publicado` → `En consultas` → `Recepción de propuestas` → `Cerrado` → `En evaluación` → `Adjudicado / Resultado publicado` → `Archivado`.

Los estados disponibles deben ajustarse al reglamento aplicable a cada proceso. No se debe inventar ni mostrar una oportunidad como abierta si no existe una convocatoria publicada y vigente.

---

## 8. Arquitectura de información y navegación

### 8.1 Portada pública

La portada debe ser institucional, formal y clara. Debe incluir:

- Identidad de ASICDOM.
- Presentación institucional.
- Áreas de actuación.
- Accesos a los ocho portales.
- Servicios y programas.
- Oportunidades y convocatorias.
- Biblioteca y marco normativo.
- Órganos de gobierno, comités y comisiones.
- Noticias y publicaciones.
- Contacto y comunidad digital.

### 8.2 Navegación general sugerida

- Inicio
- Institucional
- Órganos de gobierno
- Comités y Comisiones
- Servicios
- Formación
- Profesionales y consultores
- Empresas
- Instituciones
- Oportunidades
- Licitaciones
- Biblioteca / Asicpedia
- Acceso al portal

### 8.3 Diseño visual

- Mantener la identidad visual institucional azul y blanco.
- Priorizar claridad, legibilidad y consistencia.
- Adaptar la interfaz a escritorio, tableta y móvil.
- Evitar una apariencia de tienda comercial.
- Diferenciar visualmente la portada pública, los portales de usuario y la consola administrativa.
- Mantener consistencia de componentes, tipografía, navegación y estados.

---

## 9. Administración institucional

La administración debe disponer de una consola separada de las vistas de clientes y participantes.

### Funciones administrativas previstas

- Panel general e indicadores.
- Gestión de usuarios y organizaciones.
- Revisión y seguimiento de expedientes.
- Gestión de registros y directorios.
- Administración del catálogo de servicios.
- Gestión de programas formativos.
- Creación y administración de oportunidades.
- Gestión de licitaciones y expedientes.
- Administración de pliegos, anexos y documentos.
- Gestión de órganos, comités y comisiones.
- Biblioteca normativa y documental.
- Comunicaciones y notificaciones.
- Historial de actividad y auditoría.
- Configuración de roles y permisos.

### Separación de responsabilidades

La persona administradora de la plataforma no debe asumir automáticamente facultades de aprobación institucional. El sistema debe distinguir entre:

- Administrador técnico.
- Gestor de expedientes.
- Responsable de proceso.
- Revisor técnico.
- Órgano o autoridad institucional competente.
- Usuario participante.

Las aprobaciones y firmas deben responder a las competencias y procedimientos institucionales aplicables.

---

## 10. Gobernanza documental y normativa

ASICDOM Connect debe mantener una estructura documental coherente con las categorías institucionales:

1. Estatutos Sociales.
2. Normas ASICDOM.
3. Reglamentos ASICDOM.
4. Directivas ASICDOM.
5. Resoluciones ASICDOM.
6. Actas.
7. Asamblea.
8. Comités y Comisiones.
9. Manuales, guías y procedimientos.
10. Publicaciones y documentos técnicos.

### Metadatos recomendados por documento

- Título.
- Código o número.
- Tipo documental.
- Órgano emisor.
- Fecha.
- Versión o revisión.
- Ámbito de aplicación.
- Materias y etiquetas.
- Documento relacionado o antecedente.
- Archivo adjunto.
- Estado de publicación.
- Historial de modificaciones.

La plataforma debe permitir búsquedas y relaciones entre documentos. La trazabilidad técnica no debe confundirse con una declaración de invalidez o falta de vigencia. Los documentos institucionales que ASICDOM identifica como aprobados y vigentes deben mostrarse de acuerdo con ese estado comunicado.

### Asicpedia

Asicpedia será un sistema de consulta de definiciones, conceptos y criterios técnicos sustentados en documentación de ASICDOM. No es una enciclopedia general sin fuentes: cada entrada debe enlazar la norma, reglamento, directiva, resolución, acta o documento que la respalda.

---

## 11. Requisitos transversales

### Funcionales

- Formularios adaptados al perfil.
- Búsqueda, filtros y clasificación.
- Gestión de expedientes y adjuntos.
- Estados y flujos configurables.
- Historial de acciones.
- Notificaciones.
- Paneles diferenciados por rol.
- Exportación o descarga de documentos cuando esté permitido.

### No funcionales

- Diseño adaptable.
- Accesibilidad y facilidad de uso.
- Rendimiento adecuado.
- Escalabilidad modular.
- Mantenimiento y documentación del código.
- Manejo seguro de archivos.
- Registro de errores y eventos.
- Copias de seguridad y recuperación.
- Internacionalización y jurisdicciones configurables.

### Internacionalización

El portal debe contemplar usuarios y organizaciones de cualquier país. Los formularios deben permitir país, jurisdicción, moneda, idioma y zona horaria según las necesidades del proceso. No asumir que todos los usuarios pertenecen a República Dominicana y presentar características de documentación ISO 9001, seguriad de la informacion, ciberseguridad Y normas para la gobernabilidad de la IA

---

## 12. Arquitectura técnica y despliegue

### Plataforma acordada

**Vercel es la plataforma de desarrollo y despliegue de ASICDOM Connect.** No utilizar Lovable como entorno de construcción del proyecto.

### Base técnica conocida

El proyecto desplegado en Vercel fue identificado como una aplicación Next.js. La estructura de rutas observada incluye:

- `/` — portada.
- `/institucional` — información institucional.
- `/comites-comisiones` — comités y comisiones.
- `/portal/[perfil]` — portales diferenciados por perfil.

Estas rutas constituyen una referencia de la aplicación existente y deben contrastarse con el código fuente vigente antes de realizar cambios.

### Componentes técnicos por definir o confirmar

- Framework y versión exacta.
- Lenguaje y estructura definitiva del frontend.
- Proveedor y esquema de base de datos.
- Autenticación y gestión de sesiones.
- Almacenamiento de documentos.
- Servicio de correo y notificaciones.
- Pasarela o mecanismo de pagos, si aplica.
- Registro de auditoría.
- Entornos de desarrollo, pruebas y producción.

No se debe asumir que una función está operativa solo porque aparece en un diseño o documento de planificación. Cada módulo debe verificarse en el código y en el entorno desplegado.

### Entornos

- **Desarrollo:** cambios y pruebas internas.
- **Preproducción:** validación funcional y de permisos.
- **Producción:** portal público y operaciones reales.

### Gestión del código

- GitHub debe ser el repositorio central del código y la documentación.
- Vercel debe conectarse al repositorio para automatizar despliegues.
- Los cambios deben realizarse mediante commits identificables.
- Las ramas y revisiones deben proteger la versión de producción.
- Las variables y credenciales deben guardarse como secretos de entorno, nunca en el repositorio.

---

## 13. Seguridad, privacidad y trazabilidad

Requisitos mínimos a implementar y probar:

- Autenticación segura.
- Autorización por roles y permisos.
- Separación de datos entre usuarios y organizaciones.
- Validación de formularios en cliente y servidor.
- Control de acceso a documentos privados.
- Protección de rutas administrativas.
- Registro de cambios relevantes.
- Protección contra cargas maliciosas.
- Gestión de sesiones y recuperación de cuenta.
- Política de conservación y eliminación de datos.
- Aviso de privacidad y términos de uso.
- Copias de seguridad y procedimiento de recuperación.

Los documentos de identidad, expedientes profesionales, ofertas y propuestas no deben quedar expuestos públicamente. La publicación debe ser explícita y limitada a la información que corresponda.

---

## 14. Hoja de ruta

La secuencia siguiente es una propuesta de organización del trabajo, no un compromiso de fechas ni una afirmación de que los módulos ya estén implementados.

### Fase 1 — Base institucional y repositorio

- Crear y organizar el repositorio GitHub.
- Incorporar este README y la documentación de referencia.
- Confirmar el código fuente completo de la aplicación Next.js.
- Conectar GitHub con Vercel.
- Establecer ramas y entornos.
- Consolidar identidad visual y navegación institucional.
- Revisar las rutas existentes.

### Fase 2 — Portada y portales por perfil

- Completar portada institucional.
- Completar los ocho accesos por perfil.
- Definir experiencia y panel de cada usuario.
- Implementar navegación y diseño adaptable.
- Definir roles y permisos.

### Fase 3 — Identidad y registros

- Autenticación.
- Registro de profesionales y consultores.
- Registro de empresas.
- Registro de instituciones.
- Gestión documental de expedientes.
- Revisión y seguimiento administrativo.

### Fase 4 — Servicios y formación

- Catálogo de servicios.
- Solicitudes en línea.
- Programas formativos.
- Inscripciones y seguimiento.
- Biblioteca institucional inicial.

### Fase 5 — Oportunidades y licitaciones

- Publicación de convocatorias.
- Fichas de oportunidades.
- Pliegos y documentos.
- Consultas y aclaraciones.
- Presentación de propuestas.
- Evaluación, cierre y trazabilidad.

### Fase 6 — Operación, pagos e integraciones

- Definir e integrar los mecanismos de pago aplicables.
- Automatizar notificaciones.
- Implementar auditoría y reportes.
- Probar seguridad, privacidad y recuperación.
- Validar los procesos con usuarios de cada perfil.

### Fase 7 — Expansión 2027–2030

- Asicpedia y conocimiento institucional.
- Observatorios e indicadores.
- Cooperación e internacionalización.
- Integraciones con instituciones y organizaciones.
- Nuevos módulos según prioridades aprobadas.

---

## 15. Estado y criterios de aceptación

Este README describe el alcance funcional y la dirección del producto. No constituye una certificación de que todas las funciones estén construidas o disponibles.

Cada módulo deberá mantener un estado verificable:

- `Propuesto`
- `Diseño`
- `En desarrollo`
- `En pruebas`
- `Operativo`
- `Suspendido`

### Criterios generales para considerar un módulo operativo

1. Existe implementación en el repositorio.
2. Está desplegado en el entorno correspondiente.
3. Se ha probado el flujo completo.
4. Los permisos se han probado con los perfiles pertinentes.
5. Los errores y estados vacíos están resueltos.
6. Los documentos y datos se almacenan correctamente.
7. Existe evidencia de prueba y documentación.
8. La persona responsable confirma su aceptación.

### No confundir

- Una página visual con un proceso transaccional.
- Un formulario con un expediente gestionado.
- Una oportunidad informativa con una convocatoria abierta.
- Un catálogo de servicios con servicios habilitados.
- Un usuario registrado con un usuario verificado.
- Una función diseñada con una función probada en producción.

---

## 16. Estructura sugerida del repositorio

La estructura final debe respetar el código real existente. Como guía de organización:

```text
asicdom-connect/
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── docs/
│   ├── PROJECT_BRIEF.md
│   ├── PRODUCT_REQUIREMENTS.md
│   ├── INFORMATION_ARCHITECTURE.md
│   ├── USER_ROLES_AND_PERMISSIONS.md
│   ├── WORKFLOWS/
│   ├── GOVERNANCE/
│   ├── SECURITY_AND_PRIVACY.md
│   ├── ROADMAP.md
│   └── decisions/
├── public/
│   ├── images/
│   ├── icons/
│   └── documents/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── institucional/
│   │   ├── comites-comisiones/
│   │   └── portal/
│   ├── components/
│   ├── features/
│   │   ├── authentication/
│   │   ├── professionals/
│   │   ├── organizations/
│   │   ├── services/
│   │   ├── education/
│   │   ├── opportunities/
│   │   ├── tenders/
│   │   ├── documents/
│   │   └── administration/
│   ├── lib/
│   ├── types/
│   └── styles/
├── tests/
├── .env.example
└── package.json
```

Esta estructura es orientativa. No crear carpetas vacías ni mover archivos del proyecto existente sin revisar dependencias y rutas.

---

## 17. Documentación institucional de referencia

Los siguientes archivos forman parte del material de trabajo institucional y deben conservarse como fuentes separadas, con sus nombres y versiones:

- **ASICDOM_Documento_Maestro_Institucional.md** — compilación de antecedentes, identidad, estrategia, arquitectura institucional, programas y proyección 2012–2030.
- **ESTATUTOS_ASICDOM.doc.pdf** — Estatutos Sociales aportados por ASICDOM.
- **DAEC.html** — matriz de arquitectura orgánica, acuerdos, producción documental y normativas sectoriales.
- **Servicios ASICDOM.xlsx** — catálogo y clasificación de servicios, registros, recursos y documentación asociada.
- **roadmap-asicdom-connect-2027.html** — antecedente de planificación del portal. Debe actualizarse para reflejar la decisión posterior de desarrollar y desplegar exclusivamente en Vercel.

Los archivos institucionales fuente no deben modificarse al utilizarlos para construir el portal. Las transcripciones, resúmenes y registros de metadatos deben conservar referencia al documento original.

---

## 18. Principios de desarrollo

1. **Primero la institución:** la tecnología debe apoyar los fines de ASICDOM.
2. **Experiencia por perfil:** cada actor debe ver las funciones relevantes para su participación.
3. **Trazabilidad:** cada registro, convocatoria, documento y decisión debe conservar historial.
4. **Transparencia:** requisitos, fechas, criterios y estados deben ser claros.
5. **Internacionalización:** el sistema debe admitir participantes de cualquier país.
6. **Seguridad por diseño:** los datos privados solo serán accesibles por usuarios autorizados.
7. **Modularidad:** los componentes deben poder evolucionar sin reconstruir todo el portal.
8. **Verificación antes de publicar:** no presentar como operativa una función que no haya sido probada.
9. **Continuidad institucional:** preservar la documentación, identidad, órganos y decisiones de ASICDOM.
10. **Vercel + GitHub:** GitHub como fuente central del código y Vercel como plataforma de despliegue.

---

## Nota final

Este documento es el punto de entrada del repositorio. Debe actualizarse cuando se aprueben decisiones de producto, se implementen módulos o cambien los procesos. Las decisiones técnicas deben documentarse en `docs/decisions/` y los cambios relevantes en `CHANGELOG.md`.

**ASICDOM  — conocimiento, instituciones y oportunidades conectadas.**
