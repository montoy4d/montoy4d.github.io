---
title: "Reves"
description: "El expediente completo de cada pentest, local y cifrado: alcance, bitácora, CVSS 4.0 e informes listos sin nube ni telemetría."
date: 2026-12-20
tags: [pentest, cifrado, informes]
portada: /assets/img/proyectos/reves/tarjeta.webp
color: "216,50,61"
tema: Gestión de pentests
datos: [Código abierto, Local y cifrado, Informe en PDF y Word]
enlace: https://github.com/montoy4d/reves
enlace_texto: Ver en GitHub
description_en: "The full case file of every pentest, local and encrypted: scope, activity log, CVSS 4.0 and reports, with no cloud or telemetry."
tema_en: Pentest management
datos_en: [Open source, Local and encrypted, PDF and Word report]
enlace_texto_en: View on GitHub
---
El expediente completo de cada pentest, local y cifrado.

![Licencia MIT](https://img.shields.io/badge/licencia-MIT-1a1a1e?style=flat-square) ![Python 3.11+](https://img.shields.io/badge/python-3.11%2B-1a1a1e?style=flat-square) ![Docker Compose](https://img.shields.io/badge/docker-compose-1a1a1e?style=flat-square) ![Windows y Linux](https://img.shields.io/badge/Windows%20%C2%B7%20Linux-1a1a1e?style=flat-square)

![Reves: proyecto de pentest e informe para el cliente](https://raw.githubusercontent.com/montoy4d/reves/main/assets/screens/hero-light.png){: .sin-borde}

---

## Qué es

**Reves** es una aplicación web de **código abierto** diseñada para centralizar la gestión y documentación de pruebas de penetración (*pentesting*). Reúne en un solo entorno la información de cada proyecto, desde la **planificación y la definición del alcance** hasta el **registro de actividades**, la **documentación de vulnerabilidades** y la **generación de informes**.

Está pensada para profesionales de ciberseguridad que realizan **auditorías para clientes**, participan en programas de *Bug Bounty* o desarrollan prácticas en laboratorios y entornos *CTF*.

Su principal enfoque es la **privacidad**: funciona de forma local, sin depender de servicios externos, **sin almacenamiento en la nube y sin telemetría**.

---

## Cómo funciona

La aplicación se ejecuta mediante un **servidor web local** y se usa desde el navegador. El backend está construido con **FastAPI** y el frontend con **Svelte**, y ambos corren dentro de un mismo proceso.

| Componente | Tecnología |
| :--- | :--- |
| **Backend** | FastAPI |
| **Frontend** | Svelte |
| **Base de datos** | SQLCipher |
| **Archivos adjuntos** | AES-256-GCM |
| **Derivación de claves** | Argon2id |
| **Despliegue** | Docker Compose o pipx |
| **Red** | Solo `127.0.0.1` |

---

## Funcionalidades

Cada proyecto cuenta con un **expediente organizado por etapas** que permite:

| Función | Descripción |
| :--- | :--- |
| **Gestionar proyectos** | Organizar auditorías para clientes, ejercicios de *Bug Bounty* y prácticas en laboratorios *CTF*. |
| **Definir el alcance** | Registrar objetivos autorizados, acuerdos de confidencialidad y documentos de aprobación. |
| **Registrar actividades** | Mantener una **bitácora cronológica** de las pruebas realizadas, con fechas, horas, direcciones IP y actividades. |
| **Documentar hallazgos** | Registrar vulnerabilidades, evidencias, impacto y recomendaciones, con evaluación mediante **CVSS 4.0**. |
| **Centralizar recursos** | Almacenar notas, comandos personalizados y hallazgos reutilizables. |
| **Generar informes** | Exportar reportes en **PDF** y **Word**, con logotipo, colores, idioma y plantillas personalizables. |

### Hallazgos con CVSS 4.0

Cada hallazgo incluye la **calculadora de CVSS 4.0**, el impacto, la recomendación y las evidencias adjuntas.

![Hallazgo con su calculadora CVSS 4.0](https://raw.githubusercontent.com/montoy4d/reves/main/assets/screens/findings-light.png){: .sin-borde}

### Informes

El informe se exporta en **PDF** o **Word**, en **español** o **inglés**, con el logotipo y los colores del autor.

![Informe de pentest generado por Reves](https://raw.githubusercontent.com/montoy4d/reves/main/assets/screens/report-light.png){: .sin-borde}

### Interfaz

La interfaz está disponible en **tema oscuro, gris y claro**, y en **español** e **inglés**.

![Reves en tema oscuro, gris y claro, en español y en inglés](https://raw.githubusercontent.com/montoy4d/reves/main/assets/screens/themes-light.png){: .sin-borde}

---

## Seguridad

La información se protege mediante una **bóveda cifrada**:

- **SQLCipher** cifra la base de datos.
- **AES-256-GCM** cifra los archivos adjuntos.
- **Argon2id** deriva las claves a partir de la *contraseña maestra*.
- El servicio escucha **exclusivamente en `127.0.0.1`**, de modo que los datos permanecen bajo el control del usuario.

---

## Instalación

**Con Docker Compose**

```bash
git clone https://github.com/montoy4d/reves.git && cd reves
docker compose up -d --build
```

**Con pipx** (requiere Python 3.11 o superior)

```bash
pipx install git+https://github.com/montoy4d/reves.git
reves
```

En ambos casos la aplicación queda disponible en `http://127.0.0.1:7340`.

---

## Enlaces

- [Repositorio en GitHub](https://github.com/montoy4d/reves)
- [Licencia MIT](https://github.com/montoy4d/reves/blob/main/LICENSE)
