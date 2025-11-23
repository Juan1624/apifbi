import { getWantedList } from "../api/fbiWanted.js";
import mostrarDetalle from "./fbiDetalle.js";

export default function mostrarFBI() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <h1>FBI Most Wanted</h1>
    <div id="lista"></div>
  `;

  getWantedList().then(data => {
    const cont = document.getElementById("lista");

    data.items.slice(0, 30).forEach(item => {
      const div = document.createElement("div");
      div.classList.add("card");     // <-- ESTILO SIMPLE

      div.innerHTML = `
        <p>
          <button class="btn btnDetalle" data-id="${item.uid}">
            ${item.title}
          </button>
        </p>
      `;

      cont.appendChild(div);
    });

    document.querySelectorAll(".btnDetalle").forEach(btn => {
      btn.addEventListener("click", () => {
        mostrarDetalle(btn.dataset.id);
      });
    });
  });
}
