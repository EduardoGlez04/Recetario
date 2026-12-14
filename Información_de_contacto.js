(function () {
  const estilos = `
    .btn-info-flotante {
      position: fixed;
      bottom: 22px;
      left: 22px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background-color: #dfd6c7;
      color: #09222c;
      border: 2px solid #09222c;
      font-family: "Times New Roman", Georgia, serif;
      font-size: 1.5rem;
      font-weight: bold;
      font-style: italic;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 9999;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);
      transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
    }

    .btn-info-flotante:hover {
      background-color: #8ec5d6;
      color: #061820;
      transform: scale(1.07);
    }

    .fondo-pestana-contacto {
      display: none;
      position: fixed;
      inset: 0;
      background-color: rgba(5, 18, 26, 0.65);
      z-index: 10000;
      align-items: flex-end;
      justify-content: flex-start;
      padding: 22px;
    }

    .fondo-pestana-contacto.activa {
      display: flex;
    }

    .pestana-contacto {
      position: relative;
      background-color: #1c2224;
      color: #f4f8fa;
      border: 2px solid #dfd6c7;
      border-radius: 14px;
      padding: 20px 24px;
      max-width: 360px;
      width: 100%;
      margin-bottom: 62px;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
      font-family: "Times New Roman", Georgia, serif;
    }

    .pestana-contacto h4 {
      margin: 0 0 12px 0;
      font-size: 1.2rem;
      color: #dfd6c7;
      border-bottom: 1px solid rgba(223, 214, 199, 0.3);
      padding-bottom: 6px;
    }

    .pestana-contacto p {
      margin: 8px 0;
      font-size: 1rem;
      line-height: 1.4;
      word-break: break-word;
    }

    .pestana-contacto a {
      color: #8ec5d6;
      text-decoration: none;
    }

    .pestana-contacto a:hover {
      text-decoration: underline;
    }

    .cerrar-pestana-contacto {
      position: absolute;
      top: 10px;
      right: 12px;
      background: transparent;
      border: none;
      color: #dfd6c7;
      font-size: 1.3rem;
      cursor: pointer;
      line-height: 1;
      padding: 2px 6px;
    }

    .cerrar-pestana-contacto:hover {
      color: #8ec5d6;
    }
  `;

  const hojaEstilo = document.createElement("style");
  hojaEstilo.textContent = estilos;
  document.head.appendChild(hojaEstilo);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "btn-info-flotante";
  boton.setAttribute("aria-label", "Información de contacto");
  boton.title = "Información de contacto";
  boton.textContent = "i";

  const overlay = document.createElement("div");
  overlay.className = "fondo-pestana-contacto";
  overlay.innerHTML = `
    <div class="pestana-contacto" role="dialog" aria-modal="true" aria-label="Información de contacto">
      <button type="button" class="cerrar-pestana-contacto" aria-label="Cerrar">&times;</button>
      <h4>Información de contacto</h4>
      <p><strong>Eduardo Benur González Hernández</strong></p>
      <p>Tel: <a href="tel:5561573076">5561573076</a></p>
      <p>Correo: <a href="mailto:eduardo.gonzalez@estudiantxs.uacm.edu.mx">eduardo.gonzalez@estudiantxs.uacm.edu.mx</a></p>
    </div>
  `;

  document.body.appendChild(boton);
  document.body.appendChild(overlay);

  const btnCerrar = overlay.querySelector(".cerrar-pestana-contacto");

  function abrirPestana() {
    overlay.classList.add("activa");
  }

  function cerrarPestana() {
    overlay.classList.remove("activa");
  }

  boton.addEventListener("click", () => {
    if (overlay.classList.contains("activa")) {
      cerrarPestana();
    } else {
      abrirPestana();
    }
  });

  btnCerrar.addEventListener("click", cerrarPestana);

  overlay.addEventListener("click", (evento) => {
    if (evento.target === overlay) {
      cerrarPestana();
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      cerrarPestana();
    }
  });
})();