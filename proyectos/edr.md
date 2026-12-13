---
layout: page
title: EDR para detectar exfiltración de información
slug: edr
intro: Proyecto de titulación · Universidad Estatal Península de Santa Elena · En desarrollo
---

## El problema

La exfiltración de información suele pasar desapercibida: un proceso legítimo, un usuario con permisos y datos que salen poco a poco. Este proyecto busca detectar ese comportamiento en entornos corporativos y conservar la evidencia en memoria antes de que desaparezca.

## Arquitectura

- **Servidor:** Elasticsearch, Kibana y Fleet Server desplegados con Docker y TLS en un VPS Ubuntu con hardening (SSH por clave, UFW y Fail2Ban).
- **Endpoints:** dominio Active Directory con equipos Windows 10 y 11, políticas GPO y telemetría de Elastic Defend y PowerShell.
- **Conectividad:** comunicación cifrada entre endpoints y servidor, sin exponer los servicios a internet.
- **Evidencia:** captura selectiva de memoria volátil con ProcDump.

## Estado

| Componente | Estado |
|---|---|
| Despliegue de Elastic, Kibana y Fleet | Completado |
| Dominio AD y endpoints con telemetría | Completado |
| Captura de memoria con ProcDump | Validado |
| Reglas de detección (MITRE ATT&CK) | Siguiente fase |

## Tecnologías

`Elasticsearch` `Kibana` `Fleet` `Elastic Defend` `Docker` `Active Directory` `PowerShell` `ProcDump` `MITRE ATT&CK`

> Añade aquí capturas del panel de Kibana o un diagrama de la arquitectura en `assets/img/` cuando lo tengas listo.
