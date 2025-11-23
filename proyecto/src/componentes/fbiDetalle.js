import { getWantedDetail } from "../api/fbiWanted.js";
import { db, auth } from "../firebaseConfig.js";
import { collection, addDoc } from "firebase/firestore";

export default function mostrarDetalle(id) {
  const app = document.getElementById("app");
  app.innerHTML = "<h2>Cargando...</h2>";

  getWantedDetail(id).then(item => {
    app.innerHTML = `
      <h2>${item.title}</h2>

      <button id="guardarFBI" class="btn">
        Guardar como favorito
      </button>

      <button id="volverFBI" class="btn btn-secondary">
        Volver
      </button>
    `;

    document.getElementById("guardarFBI").addEventListener("click", async () => {
      await addDoc(collection(db, "fbiFavorites"), {
        uid: auth.currentUser.uid,
        wantedId: id,
        title: item.title,
        date: new Date()
      });
      alert("Guardado en favoritos");
    });

    document.getElementById("volverFBI").addEventListener("click", () => {
      import("./fbiLista.js").then(m => m.default());
    });
  });
}
