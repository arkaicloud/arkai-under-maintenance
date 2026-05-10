import { createFileRoute } from "@tanstack/react-router";
import { renderErrorPage } from "@/lib/error-page";

export const Route = createFileRoute("/manutencao")({
  component: MaintenancePreview,
  head: () => ({
    meta: [
      { title: "Sistema em manutenção — Arkai" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function MaintenancePreview() {
  // Renders the exact same HTML served by the SSR error fallback
  return (
    <iframe
      title="Maintenance preview"
      srcDoc={renderErrorPage()}
      style={{ border: 0, width: "100vw", height: "100vh", display: "block" }}
    />
  );
}
