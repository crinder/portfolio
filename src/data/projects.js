import joyeria from '@/img/joyeria.png';
import space from '@/img/space-game.png';
import creative from '@/img/creative-za.png';
import rousse_queen from '@/img/rousse-queen.png';
import desklabImg from '@/img/rousse-queen.png';

export const data = {
    projects: [
        {
            title: "DeskLab — Catálogo & Carrito IA",
            category: "Web App & AI Assistant",
            description: "Aplicación de gestión de catálogo e inventario con Carrito Inteligente basado en Gemini y MCP para optimización de presupuesto y reemplazo atómico del carrito. Arquitectura en memoria con patrón Repository y despliegue automatizado mediante GitHub Actions, Docker y Caddy en Hetzner.",
            image: desklabImg,
            gradient: "from-cyan-500/20 to-blue-500/20",
            tech: ["Next.js", "Bun", "Tailwind CSS", "Gemini / MCP", "Docker", "Caddy"],
            metrics: { principal: "MCP Cart AI", secundaria: "CI/CD Docker", extra: "Next.js Standalone" },
            url: "https://desklab-demo.crissdev9.com",
            color: "cyan-500"
        }
    ]
}
