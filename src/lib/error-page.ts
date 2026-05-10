export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>Sistema em manutenção — Arkai</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <link rel="icon" href="/arkai-logo.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&family=Roboto+Mono:wght@400;500&display=swap" rel="stylesheet" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      :root {
        --ink: #131313;
        --panel: #121212;
        --blue: #17BBF5;
        --white: #ffffff;
        --muted: #8a8a8a;
        --line: rgba(255,255,255,0.10);
      }
      html, body { height: 100%; }
      body {
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        background: var(--ink);
        color: var(--white);
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        overflow-x: hidden;
        position: relative;
      }
      body::before {
        content: '';
        position: fixed; inset: 0;
        background-image: radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px);
        background-size: 4px 4px;
        pointer-events: none;
        z-index: 0;
      }
      body::after {
        content: '';
        position: fixed;
        top: -20%; left: 50%;
        transform: translateX(-50%);
        width: 900px; height: 900px;
        background: radial-gradient(circle, rgba(23,187,245,0.18), transparent 60%);
        filter: blur(40px);
        pointer-events: none;
        z-index: 0;
      }
      .container {
        max-width: 1520px;
        width: 100%;
        margin-inline: auto;
        padding-inline: clamp(20px, 3vw, 48px);
        position: relative;
        z-index: 1;
      }
      header.nav {
        height: 64px;
        display: flex; align-items: center; justify-content: space-between;
        border-bottom: 1px solid var(--line);
      }
      .brand { display: flex; align-items: center; gap: 12px; }
      .brand img { width: 28px; height: 28px; display: block; }
      .wordmark {
        font-family: 'Inter', sans-serif;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.34em;
        font-size: 14px;
        color: var(--white);
      }
      .nav-status {
        font-family: 'Roboto Mono', ui-monospace, monospace;
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--muted);
        display: flex; align-items: center; gap: 8px;
      }
      .dot {
        width: 8px; height: 8px; border-radius: 999px;
        background: var(--blue);
        box-shadow: 0 0 12px var(--blue);
        animation: pulse 1.8s ease-in-out infinite;
      }
      @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.4; transform: scale(0.8); }
      }
      main {
        flex: 1;
        display: grid;
        place-items: center;
        padding-block: clamp(64px, 12vh, 140px);
      }
      .card {
        max-width: 760px;
        text-align: center;
      }
      .eyebrow {
        font-family: 'Roboto Mono', ui-monospace, monospace;
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--blue);
        margin-bottom: 24px;
        display: inline-flex;
        align-items: center;
        gap: 10px;
      }
      .eyebrow::before, .eyebrow::after {
        content: '';
        width: 28px; height: 1px;
        background: var(--blue);
        opacity: 0.6;
      }
      h1 {
        font-size: clamp(40px, 7vw, 88px);
        line-height: 0.95;
        letter-spacing: -0.04em;
        font-weight: 800;
        margin-bottom: 24px;
      }
      h1 .accent { color: var(--blue); }
      p.lead {
        font-size: clamp(18px, 1.6vw, 22px);
        line-height: 1.6;
        color: var(--muted);
        max-width: 640px;
        margin: 0 auto 40px;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      .flip-words {
        position: relative;
        display: inline-block;
        min-width: 200px;
        height: 1.4em;
        vertical-align: middle;
        text-align: center;
        overflow: hidden;
      }
      .flip-words span {
        position: absolute;
        left: 50%;
        top: 0;
        transform: translateX(-50%) translateY(100%);
        opacity: 0;
        color: var(--blue);
        font-weight: 600;
        white-space: nowrap;
        animation: flipWord 12.5s linear infinite;
      }
      .flip-words span:nth-child(1) { animation-delay: 0s; }
      .flip-words span:nth-child(2) { animation-delay: 2.5s; }
      .flip-words span:nth-child(3) { animation-delay: 5s; }
      .flip-words span:nth-child(4) { animation-delay: 7.5s; }
      .flip-words span:nth-child(5) { animation-delay: 10s; }
      @keyframes flipWord {
        0%   { transform: translateX(-50%) translateY(100%) rotateX(-90deg); opacity: 0; filter: blur(6px); }
        4%   { transform: translateX(-50%) translateY(0) rotateX(0); opacity: 1; filter: blur(0); }
        16%  { transform: translateX(-50%) translateY(0) rotateX(0); opacity: 1; filter: blur(0); }
        20%  { transform: translateX(-50%) translateY(-100%) rotateX(90deg); opacity: 0; filter: blur(6px); }
        100% { transform: translateX(-50%) translateY(-100%) rotateX(90deg); opacity: 0; filter: blur(6px); }
      }
      .subtext {
        font-size: clamp(14px, 1.1vw, 16px);
        color: var(--muted);
        text-align: center;
        margin: -24px auto 40px;
        max-width: 520px;
      }
      .actions {
        display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        padding: 14px 22px;
        border-radius: 10px;
        font: inherit;
        font-weight: 500;
        font-size: 14px;
        cursor: pointer;
        text-decoration: none;
        border: 1px solid transparent;
        transition: transform 0.2s ease, background 0.2s ease;
      }
      .btn .arrow { transition: transform 0.25s ease; display: inline-block; }
      .btn:hover { transform: translateY(-2px); }
      .btn:hover .arrow { transform: rotate(45deg); }
      .btn:active { transform: scale(0.97); }
      .btn-primary { background: var(--blue); color: var(--ink); }
      .btn-outline { background: transparent; color: var(--white); border-color: rgba(255,255,255,0.2); }
      .btn-outline:hover { background: rgba(255,255,255,0.05); }
      footer.foot {
        border-top: 1px solid var(--line);
        padding-block: 20px;
        font-family: 'Roboto Mono', ui-monospace, monospace;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--muted);
        display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <header class="nav">
        <div class="brand">
          <img src="/arkai-logo.png" alt="Arkai" />
          <span class="wordmark">Arkai</span>
        </div>
        <div class="nav-status"><span class="dot"></span> Status do sistema</div>
      </header>
    </div>

    <main>
      <div class="container">
        <div class="card">
          <div class="eyebrow">Manutenção programada</div>
          <h1>Sistema em <span class="accent">manutenção.</span></h1>
          <p class="lead">
            <span>Estamos</span>
            <span class="flip-words">
              <span>Otimizando...</span>
              <span>Atualizando...</span>
              <span>Sincronizando...</span>
              <span>Preparando...</span>
              <span>Estabilizando...</span>
            </span>
          </p>
          <p class="subtext">Em alguns minutos tudo estará disponível novamente.</p>
          <div class="actions">
            <button class="btn btn-primary" onclick="location.reload()">
              Tentar novamente <span class="arrow">↗</span>
            </button>
            <a class="btn btn-outline" href="mailto:contato@arkai.com.br">
              Falar com o time <span class="arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </main>

    <div class="container">
      <footer class="foot">
        <span>© Arkai — Operação inteligente</span>
        <span>Voltaremos em breve</span>
      </footer>
    </div>
  </body>
</html>`;
}
