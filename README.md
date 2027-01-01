# DC vs WIZKAS — Arcade Tag Fighter

Combates arcade uno contra uno con personajes y una presentación inspirada en las recreativas. Juega en la web o descarga la versión para Android.

[![Deploy site to GitHub Pages](https://github.com/dcg0/DC-vs-WIZ/actions/workflows/pages.yml/badge.svg)](https://github.com/dcg0/DC-vs-WIZ/actions/workflows/pages.yml)
[![Validate](https://github.com/dcg0/DC-vs-WIZ/actions/workflows/ci.yml/badge.svg)](https://github.com/dcg0/DC-vs-WIZ/actions/workflows/ci.yml)
[![CodeQL](https://github.com/dcg0/DC-vs-WIZ/actions/workflows/codeql.yml/badge.svg)](https://github.com/dcg0/DC-vs-WIZ/actions/workflows/codeql.yml)
[![Static security checks](https://github.com/dcg0/DC-vs-WIZ/actions/workflows/security.yml/badge.svg)](https://github.com/dcg0/DC-vs-WIZ/actions/workflows/security.yml)

## Jugar

- [Abrir la página del juego](https://dcg0.github.io/DC-vs-WIZ/)
- [Jugar directamente en el navegador](https://dcg0.github.io/DC-vs-WIZ/game/game.html)
- [Descargar la APK para Android](https://github.com/dcg0/DC-vs-WIZ/releases/latest/download/DC-vs-WIZ.apk)
- [Descargar el juego web](https://github.com/dcg0/DC-vs-WIZ/releases/latest/download/DC-vs-WIZ-web.zip)

![Portada de DC vs WIZKAS](game/assets/portada.png)

## Vista previa

![Captura de la demo](Imagen%201.png)

![Captura adicional](Imagen%202.png)

## Compilar la APK

La aplicación Android es un contenedor WebView. Gradle copia el contenido de `game/` a los assets de Android antes de compilar.

```bash
cd android
./gradlew assembleRelease
```

El APK sin firmar se genera en `android/app/build/outputs/apk/release/app-release-unsigned.apk`. Para distribuirlo, fírmalo con una clave Android.

## Seguridad

Consulta [SECURITY.md](SECURITY.md) para informar una vulnerabilidad de forma privada.

---

Autor: DC-Laboratory
> **Nota:** el `.gitignore` de este repositorio sigue el estándar universal de DC-LAB, adaptado a este proyecto conservando sus reglas específicas.
