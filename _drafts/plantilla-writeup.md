---
layout: post
title: "HTB · Nombre de la máquina"
description: "Resumen de una línea: vector de entrada y escalada."
platform: Hack The Box
difficulty: Fácil
tags: [linux, web, privesc]
---

<!-- Copia este archivo a _posts/ con el nombre AAAA-MM-DD-nombre-maquina.md
     Publica solo máquinas y retos RETIRADOS. -->

## Resumen

Una o dos frases: qué servicio fue el punto de entrada, qué vulnerabilidad lo permitió y cómo escalé privilegios.

## Reconocimiento

```bash
nmap -sCV -p- --min-rate 5000 -oN nmap.txt 10.10.10.10
```

Qué puertos y servicios encontré, y cuál me pareció prometedor y por qué.

## Enumeración

Directorios, endpoints, versiones y cualquier pista relevante.

```bash
ffuf -u http://10.10.10.10/FUZZ -w /usr/share/wordlists/dirb/common.txt
```

## Explotación

Paso a paso hasta conseguir acceso inicial. Incluye capturas en `assets/img/` cuando ayuden.

## Escalada de privilegios

Cómo pasé de usuario a root o Administrator.

## Lecciones aprendidas

- Qué aprendí.
- Cómo se habría evitado la vulnerabilidad.
