---
title: "dwebs"
description: "El reconocimiento inicial de un dominio en una sola consulta: trece servicios, cada hallazgo con su fuente y un informe listo para descargar."
date: 2026-12-23
tags: [reconocimiento, osint, dominios]
portada: /assets/img/proyectos/dwebs/tarjeta.webp
color: "47,138,132"
tema: Reconocimiento de dominios
datos: [Trece servicios, Sin cuenta para empezar, Informe en PDF y Markdown]
enlace: https://dwebs.montoy4d.com
enlace_texto: Abrir dwebs
description_en: "Initial recon of a domain in a single lookup: thirteen services, every finding with its source and a report ready to download."
tema_en: Domain reconnaissance
datos_en: [Thirteen services, No account needed to start, PDF and Markdown report]
enlace_texto_en: Open dwebs
---
Lo primero que un atacante sabría de tu dominio, en una sola consulta.

![13 servicios](https://img.shields.io/badge/servicios-13-1a1a1e?style=flat-square) ![Sin cuenta para empezar](https://img.shields.io/badge/cuenta-opcional-1a1a1e?style=flat-square) ![Informe en PDF y Markdown](https://img.shields.io/badge/informe-PDF%20%C2%B7%20Markdown-1a1a1e?style=flat-square) ![Español e inglés](https://img.shields.io/badge/ES%20%C2%B7%20EN-1a1a1e?style=flat-square)

![dwebs: resultado de una consulta e informe en PDF](/assets/img/proyectos/dwebs/portada.webp){: .sin-borde}

**[Consultar un dominio en dwebs.montoy4d.com](https://dwebs.montoy4d.com)**

---

## Qué es

**dwebs** es una aplicación web que reúne el **reconocimiento inicial** de un dominio o subdominio. En lugar de repartir el trabajo entre WHOIS, consultas DNS, buscadores de certificados y detectores de tecnologías, lanza **trece servicios a la vez** y junta sus respuestas en una sola página.

Está pensada para *pentesters* que necesitan un primer mapa antes de empezar, para administradores que quieren saber **qué deja a la vista su propio sitio** y para quien estudia seguridad u *OSINT*.

Su principal enfoque es la **claridad**: cada dato indica **de dónde salió** y **cuánto te puedes fiar de él**, y cada servicio cierra con una interpretación de lo que significa.

---

## Cómo funciona

Escribes un dominio y dwebs consulta **fuentes públicas**, como el DNS, los registros de dominios y los certificados emitidos. **Siete de los trece servicios nunca tocan el sitio**. Los demás hacen visitas normales, como las de cualquier navegador, y el de subdominios solo cuando el DNS no basta.

dwebs **no envía cargas de ataque, no escanea puertos y no prueba contraseñas**.

| Componente | Tecnología |
| :--- | :--- |
| **Backend** | FastAPI |
| **Frontend** | Svelte |
| **Base de datos** | PostgreSQL |
| **Lectura de portadas** | Chromium aislado |
| **Informes** | Typst y Markdown |
| **Despliegue** | Docker Compose |

---

## Los trece servicios

### Sin contacto con el sitio

| Servicio | Qué muestra |
| :--- | :--- |
| 01 **Registro** | Dónde se registró el dominio, cuándo se creó y cuándo vence. |
| 02 **DNS** | Direcciones, servidores de nombres y de correo, CAA y DNSSEC. |
| 03 **Correo** | Si un tercero podría enviar correo en nombre del dominio, según SPF, DKIM y DMARC. |
| 04 **Red** | A qué empresa pertenece cada IP y en qué red está. |
| 06 **Cobertura del CDN** | Qué nombres pasan por el CDN y cuáles apuntan directo a un servidor. |
| 07 **Puertos conocidos** | Puertos que Shodan ya encontró abiertos. |
| 08 **Alojamiento** | Si parece un hosting compartido, un VPS o una plataforma. |

### Con visitas normales

| Servicio | Qué muestra |
| :--- | :--- |
| 05 **Subdominios** | Otros nombres del dominio, con los activos separados de los inactivos. Visita el sitio solo si el DNS no basta. |
| 09 **TLS** | El certificado y las versiones de TLS que acepta el servidor. |
| 10 **Cabeceras** | Las instrucciones de seguridad que recibe el navegador, como HSTS y CSP. |
| 11 **Tecnologías** | Con qué está hecho el sitio y a qué terceros llama. |
| 12 **Archivos declarados** | Lo que publican `robots.txt` y `security.txt`. |
| 13 **WAF** | Los rastros del filtro que protege la aplicación. |

---

## Funcionalidades

| Función | Descripción |
| :--- | :--- |
| **Empezar por lo importante** | El resultado abre con un **titular**: lo que conviene mirar primero. |
| **Ver a dónde llega cada nombre** | Un gráfico muestra qué subdominios pasan por el CDN y cuáles **dejan su IP a la vista**. |
| **Decidir sobre cada hallazgo** | Guardar lo que importa y descartar lo que no. |
| **Descargar el informe** | En **PDF** o **Markdown**, con o sin cuenta. |
| **Conservar consultas** | Con una cuenta, los hallazgos guardados quedan disponibles para volver a ellos. |

### Hallazgos con interpretación

Cada hallazgo lleva un **código** para citarlo, su **fuente** y su nivel de **certeza**: *visto*, *inferido* o *sin dato*. La interpretación sale de **reglas fijas**, sin inteligencia artificial, y dice en qué hallazgos se apoya.

![Servicio de cobertura del CDN con su interpretación](/assets/img/proyectos/dwebs/hallazgo.webp){: .sin-borde}

### Informe

El informe reúne lo que hay por revisar, **cómo se corrige cada punto** y el detalle de los servicios.

![Informe de reconocimiento generado por dwebs](/assets/img/proyectos/dwebs/informe.webp){: .sin-borde}

### Interfaz

La interfaz está disponible en **tema claro y oscuro**, en **español** e **inglés**, y se adapta al teléfono.

![dwebs en tema oscuro y claro, en español, en inglés y en el teléfono](/assets/img/proyectos/dwebs/temas.webp){: .sin-borde}

---

## Seguridad y privacidad

dwebs quiere saber lo menos posible de quien consulta:

- **No pide correo, teléfono ni nombre**, tampoco para crear una cuenta.
- **No guarda tu IP** ni lleva un registro de qué dominio consultaste.
- **Sin publicidad de terceros, analítica ni rastreadores.**
- Sin cuenta, el resultado **se borra a los 30 minutos**.
- Si borras tu cuenta, se borra todo lo que había en ella.

Y protege lo poco que guarda:

- **Argon2id** protege las contraseñas, y las que ya aparecen en filtraciones se rechazan.
- El **segundo factor** es opcional y su secreto se guarda cifrado.
- La **base de datos no tiene conexión de red**.
- Las portadas se abren en un **navegador aislado**, sin acceso a la base ni a las claves.

El detalle completo está en la [política de privacidad](https://dwebs.montoy4d.com/#privacidad).

### Si el dominio es tuyo

Puedes impedir que dwebs lo consulte con un registro DNS, sin escribir a nadie:

```text
_dwebs.tudominio.com   TXT   "no"
```

---

## Cómo usarlo

1. Entra en [dwebs.montoy4d.com](https://dwebs.montoy4d.com) y escribe un dominio tuyo o que tengas permiso de revisar.
2. Lee el titular y abre los servicios marcados en naranja.
3. Guarda los hallazgos que te sirvan y descarga el informe.

**No necesitas cuenta para empezar.** Con una tienes más consultas al día y puedes conservar lo que guardes. Desde una VPN o Tor sí hace falta.

Un resultado de dwebs muestra lo que un dominio enseña en público. **No es un permiso para atacarlo ni reemplaza una prueba de penetración.**

---

## Enlaces

- [Abrir dwebs](https://dwebs.montoy4d.com)
- [Repositorio en GitHub](https://github.com/montoy4d/dwebs-app)
- [Guía: cómo leer un resultado](https://dwebs.montoy4d.com/#guia)
- [Uso permitido](https://dwebs.montoy4d.com/#uso)
- [Qué recibe un sitio cuando dwebs lo visita](https://dwebs.montoy4d.com/#visitas)
