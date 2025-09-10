Título: Tic Tac Toe - Juego interactivo
Descripción corta: Juego clásico Tic Tac Toe implementado con React + Tailwind v4. Incluye control de historial, manejo de empate y detección de ganador.

Características técnicas:

- React (componentes funcionales + hooks)
- Tailwind CSS v4 para estilos
- Deploy sugerido: Vercel o Netlify

Ideas de mejora para el portafolio:

- Añadir modo un jugador (IA) usando minimax o heurística simple
- Animaciones con Framer Motion

Cómo ejecutar (local con Vite + Tailwind v4):

1. npm create vite@latest mi-tictactoe -- --template react
2. npm install tailwindcss @tailwindcss/vite
3. Configurar vite.config.js con el plugin tailwindcss()
4. En src/index.css usar:
   @import "tailwindcss/preflight";
   @import "tailwindcss/utilities";
5. Ejecutar npm run dev
