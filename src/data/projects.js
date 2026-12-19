import desklabImg from '@/img/rousse-queen.png';
import docuchekcImg from '@/img/docucheck-ia.png'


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
        },
        {
            title: "DocuCheck — Auditoría de Facturas IA",
            category: "Web App & Document AI",
            description: "Auditoría automatizada de facturas y recibos (PDF e imágenes) con extracción estructurada mediante Gemini AI y validación matemática de subtotales, impuestos y totales con Zod. Incluye procesamiento por lotes, vista previa interactiva y panel de detección de discrepancias. Desarrollada con Next.js App Router y desplegada vía CI/CD en Docker.",
            image: docuchekcImg,
            gradient: "from-emerald-500/20 to-teal-500/20",
            tech: ["Next.js", "Bun", "Gemini API", "Zod", "Tailwind CSS", "Docker"],
            metrics: { principal: "OCR & JSON Estructurado", secundaria: "Validación Zod", extra: "CI/CD Docker" },
            url: "https://docucheck.crissdev9.com", // ajusta si usas otro subdominio
            color: "emerald-500"
        }
    ]
}
