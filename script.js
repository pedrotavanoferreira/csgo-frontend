const api = "http://localhost:8080/weapons";

function createWeapon() {
  fetch(api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: document.getElementById("createId").value,
      name: document.getElementById("createName").value,
      type: document.getElementById("createType").value,
      skin: document.getElementById("createSkin").value
    })
  })
    .then(res => {
      if (!res.ok) throw new Error("Erro ao criar arma");
      alert("Arma criada com sucesso!");
    })
    .catch(err => alert(err.message));
}

function getWeapons() {
  fetch(api)
    .then(res => res.json())
    .then(data => {
      const result = document.getElementById("result");
      result.innerHTML = "";

      data.forEach(w => {
        result.innerHTML += `
          <div class="weapon">
            <img src="https://cdn.cloudflare.steamstatic.com/apps/csgo/images/inventory/weapons/${(w.type || "knife").toLowerCase()}.png">
            <div>
              <b>${w.name}</b><br>
              Tipo: ${w.type}<br>
              Skin: ${w.skin}
            </div>
          </div>
        `;
      });
    })
    .catch(() => alert("Erro ao buscar armas"));
}

function updateWeapon() {
  const id = document.getElementById("updateId").value;
  const name = document.getElementById("updateName").value;
  const type = document.getElementById("updateType").value;
  const skin = document.getElementById("updateSkin").value;

  fetch(`${api}?id=${id}&name=${encodeURIComponent(name)}&type=${encodeURIComponent(type)}&skin=${encodeURIComponent(skin)}`, {
    method: "PUT"
  })
    .then(res => {
      if (!res.ok) throw new Error("Erro ao atualizar arma");
      alert("Arma alterada!");
    })
    .catch(err => alert(err.message));
}

function deleteWeapon() {
  const id = document.getElementById("deleteId").value;

  fetch(`${api}/${id}`, {
    method: "DELETE"
  })
    .then(res => {
      if (!res.ok) throw new Error("Erro ao deletar arma");
      alert("Arma deletada!");
    })
    .catch(err => alert(err.message));
}
