async function fetchUsers() {
  const res = await fetch("/api/users");
  const users = await res.json();

  const ul = document.getElementById("usersList");
  ul.innerHTML = "";

  users.forEach((u) => {
    const li = document.createElement("li");
    li.textContent = `${u.prenom} ${u.nom} (id: ${u.id}) `;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", async () => {
      await fetch(`/api/users/${u.id}`, {
        method: "DELETE",
      });

      fetchUsers();
    });

    li.appendChild(deleteBtn);
    ul.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  fetchUsers();

  const form = document.getElementById("userForm");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();

    if (!nom || !prenom) return;

    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, prenom }),
    });

    form.reset();
    fetchUsers();
  });
});
