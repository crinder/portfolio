import desklabImg from '@/img/rousse-queen.png';

export const data = {
    projects: [
        {
            title: "DeskLab — Catálogo & Carrito IA",
            category: "Web App & AI Assistant",
            description: "Catálogo digital y control de stock potenciado con inteligencia artificial (Gemini + MCP) para recomendar combinaciones de productos según el presupuesto del cliente. Desarrollada en Next.js y desplegada mediante CI/CD en Docker.",
            image: desklabImg,
            gradient: "from-cyan-500/20 to-blue-500/20",
            tech: ["Next.js", "Bun", "Tailwind CSS", "Gemini / MCP", "Docker", "Caddy"],
            metrics: { principal: "MCP Cart AI", secundaria: "CI/CD Docker", extra: "Next.js Standalone" },
            url: "https://desklab-demo.crissdev9.com",
            color: "cyan-500"
        }
    ]
}
