const $ = (selector) => document.querySelector(selector);
const items = () => [...document.querySelectorAll(".task")];

const today = new Date();
$("#today").textContent = today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
today.setHours(0, 0, 0, 0);

// Preenche o dia, o mês e o aviso de cada tarefa
items().forEach((item) => {
  const date = new Date(`${item.dataset.date}T00:00:00`);
  const days = Math.round((date - today) / 86400000);
  item.querySelector(".day strong").textContent = date.getDate();
  item.querySelector(".day span").textContent = date.toLocaleDateString("en-US", { month: "short" });

  const badge = item.querySelector("small");
  const [text, tone] =
    days === 0 ? ["Today", "today"] :
    days === 1 ? ["Tomorrow", "soon"] :
    days < 0 ? ["Past date", "late"] : [`In ${days} days`, "later"];
  badge.textContent = text;
  badge.className = tone;
});

function updateEmpty() {
  const total = items().length;
  const visible = items().filter((item) => !item.hidden).length;
  $("#empty").hidden = visible > 0;
  $("#empty").textContent = total
    ? "No task matches your search."
    : "Your day is free. Register your first task above.";
  if (!total) {
    $("#search")?.remove();
    $(".deleteTasks")?.remove();
    $(".confirm")?.remove();
  }
}

$("#search")?.addEventListener("input", (event) => {
  const term = event.target.value.toLowerCase();
  items().forEach((item) => {
    const text = item.querySelector("h3").textContent + " " + item.querySelector(".info p").textContent;
    item.hidden = !text.toLowerCase().includes(term);
  });
  updateEmpty();
});

async function deleteTask(item) {
  const response = await fetch(`/del-task/${item.dataset.id}`, { method: "DELETE" });
  if (!response.ok && response.status !== 404) throw new Error();
  item.remove();
}

async function deleteTasks(list, button) {
  button.disabled = true;
  $("#error").textContent = "";
  try {
    for (const item of list) await deleteTask(item);
  } catch {
    $("#error").textContent = "Could not delete. Check the server and try again.";
  }
  button.disabled = false;
  updateEmpty();
}

items().forEach((item) => {
  const button = item.querySelector(".remove");
  button.addEventListener("click", () => deleteTasks([item], button));
});

function toggleConfirm(open) {
  if (!$(".confirm")) return;
  $(".confirm").hidden = !open;
  $(".deleteTasks").hidden = open;
}

$(".deleteTasks")?.addEventListener("click", () => toggleConfirm(true));
$(".cancel")?.addEventListener("click", () => toggleConfirm(false));
$(".danger")?.addEventListener("click", async (event) => {
  await deleteTasks(items(), event.target);
  toggleConfirm(false);
});