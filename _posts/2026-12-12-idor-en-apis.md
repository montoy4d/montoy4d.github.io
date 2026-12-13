---
layout: post
title: "IDOR: por qué sigue siendo uno de los fallos más comunes en las API"
description: "Qué es un IDOR (BOLA), por qué aparece tanto y cómo se detecta y se corrige."
tags: [web, api, idor, bola, owasp]
---

Una de las vulnerabilidades que más encuentro en aplicaciones web y API no requiere ningún exploit complejo. Basta con cambiar un número.

## Qué es un IDOR

**IDOR** (*Insecure Direct Object Reference*) ocurre cuando una aplicación usa un identificador que controla el usuario, como un ID en la URL o en el cuerpo de una petición, y **no comprueba si ese usuario tiene permiso** sobre el objeto que pide.

En el contexto de API, OWASP lo llama **BOLA** (*Broken Object Level Authorization*) y lo sitúa en el primer puesto del **OWASP API Security Top 10**.

## Un ejemplo sencillo

Un usuario autenticado consulta su propio perfil:

```http
GET /api/users/1001 HTTP/1.1
Authorization: Bearer <token del usuario 1001>
```

Si cambia el ID y el servidor responde igual, puede leer los datos de otro usuario:

```http
GET /api/users/1002 HTTP/1.1
Authorization: Bearer <token del usuario 1001>
```

El token es válido, así que la **autenticación** funciona. Lo que falla es la **autorización**: nadie comprobó que el usuario 1001 tenga derecho a ver el objeto 1002.

## Por qué aparece tanto

- El control se hace en el frontend, ocultando botones o enlaces, pero el backend confía en lo que recibe.
- Cada endpoint implementa su propia comprobación, y basta con que uno la olvide.
- Usar IDs difíciles de adivinar (UUID) se confunde con proteger el recurso. Dificulta el ataque, pero no lo impide si el ID se filtra en otra respuesta.

## Cómo lo pruebo

1. Creo **dos cuentas** de prueba con el mismo rol, A y B.
2. Con un proxy como **Burp Suite**, capturo las peticiones de A que incluyen identificadores.
3. Repito esas peticiones con la sesión de A, pero apuntando a los objetos de B.
4. Pruebo todos los métodos: no solo leer (`GET`), también modificar (`PUT`, `PATCH`) y borrar (`DELETE`).

## Cómo se corrige

- Comprobar en el **servidor**, en cada petición, que el objeto pertenece al usuario o que su rol permite acceder a él.
- Centralizar esa comprobación en un solo lugar, en vez de repetirla en cada endpoint.
- Incluir pruebas automáticas que intenten acceder a objetos de otro usuario.

> Todas las pruebas que hago sobre aplicaciones reales cuentan con autorización por escrito. Los ejemplos de este artículo son genéricos y no corresponden a ningún cliente.
