import { db, auth } from "../firebaseConfig.js";
import { collection, query, where, getDocs } from "firebase/firestore";
import { getWantedDetail } from "../api/fbiWanted.js";

export default function mostrarFavoritos() {
  const app = document.getElementById("app");
  app.innerHTML = "<h1>Mis favoritos FBI</h1><div id='fav'></div>";

  const q = query(
    collection(db, "fbiFavorites"),
    where("uid", "==", auth.currentUser.uid)
  );

  getDocs(q).then(async snap => {
    const cont = document.getElementById("fav");
    const favoritos = snap.docs.map(d => d.data());

    if (favoritos.length === 0) {
      cont.innerHTML = "<p>No tienes favoritos aún.</p>";
      return;
    }

    const detalles = await Promise.all(
      favoritos.map(f => getWantedDetail(f.wantedId))
    );

    detalles.forEach(det => {
      const div = document.createElement("div");
      div.classList.add("card");   // <-- TARJETAS SIMPLES
      div.innerHTML = `<h3>${det.title}</h3>`;
      cont.appendChild(div);
    });
  });
}
