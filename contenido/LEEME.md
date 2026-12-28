# Cómo editar el portafolio

`index.html` se genera: no lo edites a mano.

| Quiero cambiar | Archivo |
|---|---|
| Portada, botones, contacto | `perfil.json` |
| Un proyecto (agregar, quitar, ordenar, `tema` de color y `ancho` 2, 3 o 4) | `proyectos.json` y su dibujo en `portadas/` |
| Un caso real | `casos.json` y, si lleva, su figura en `figuras/` o su maqueta (`mini`) en `js/diagramas/mini.js` |
| Tecnologías y sus logos | `stack.json` y `tecnologias.json` (el tamaño en la tabla y «dónde la usé» salen solos de los proyectos) |
| Un diagrama | `js/diagramas/` (un archivo de datos por diagrama, sumado en `index.js`) |

Después de editar, y antes de publicar:

    node herramientas/construir.mjs

Avisa si hay un id repetido o si un proyecto apunta a una simulación o diagrama que no existe.
