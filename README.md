# Cuaderno de Crayones — Portafolio de Steven

Portafolio personal estilo cuaderno dibujado a mano con crayones de cera, construido en **un solo archivo autocontenido (`index.html`)** con HTML5, CSS3, JavaScript Vanilla y recursos 100% generados en SVG/Canvas (sin imágenes externas ni librerías pesadas).

🌐 **Demo en vivo (GitHub Pages):** https://stevenaov.github.io/portafolio/

## Características

- **Estética artesanal con crayones**: tipografías manuscritas (`Caveat Brush`, `Gochi Hand`, `Patrick Hand`), bordes orgánicos, filtros SVG de cera, cinta adhesiva (*washi tape*) e ilustraciones originales en SVG.
- **Papel arrugado procedural**: textura realista generada al vuelo en Canvas (100% continua sin costuras) para ambos temas.
- **Tema Claro por defecto + Tema Oscuro ("Cartulina Negra")**: interruptor animado Sol / Luna de crayón con persistencia en `localStorage`.
- **Animaciones ligadas al scroll**: hilo continuo de crayón guiado por una punta animada, trazos SVG auto-dibujables y parallax suave respetando `prefers-reduced-motion`.
- **Sorpresas interactivas**:
  - **Caja de Crayones**: cambia el color acento en vivo o activa el **Modo Garabato** para dibujar con crayón sobre la hoja.
  - **Modal "Ver boceto"**: muestra el proceso wireframe de diseño y notas técnicas de cada proyecto.
  - **Postal de contacto**: validación en vivo, animación de avión de papel y copia rápida de correo con confeti de garabatos.

## Cómo personalizar tus datos

Abre [`index.html`](./index.html) y edita el objeto `PORTFOLIO_DATA` al principio del bloque `<script>` para actualizar tu correo, proyectos, habilidades y redes sociales.
