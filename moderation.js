const statusFilter = document.getElementById("statusFilter");
const resetBtn = document.getElementById("resetBtn");
const modList = document.getElementById("modList");
const modMsg = document.getElementById("modMsg");

function renderModeration() {
  const resources = getResources();
  const filter = statusFilter.value;
  const items = [];

  for (let i = 0; i < resources.length; i++) {
    const r = resources[i];
    if (filter === "needs_review" && (r.status === "pending" || r.status === "flagged")) {
      items.push(r);
    } else if (filter === "approved" && r.status === "approved") {
      items.push(r);
    } else if (filter === "all") {
      items.push(r);
    }
  }

  if (items.length === 0) {
    modList.innerHTML = "<p>No resources in this moderation view.</p>";
    return;
  }

  let html = "";
  for (let i = 0; i < items.length; i++) {
    const r = items[i];
    html += '<div class="card">';
    html += "<h3>" + escapeHtml(r.title) + ' <span class="status">[' + escapeHtml(r.status) + "]</span></h3>";
    html += '<div class="meta">';
    html += '<span class="tag">' + escapeHtml(r.category) + "</span>";
    html += '<span class="tag">' + escapeHtml(r.course) + "</span>";
    html += "By " + escapeHtml(r.author) + " | Added: " + escapeHtml(r.date);
    html += "</div>";
    html += "<p>" + escapeHtml(r.description) + "</p>";
    html += '<div class="actions">';
    html += '<a class="btn" href="preview.html?id=' + r.id + '">Preview</a>';
    if (r.status !== "approved") {
      html += '<button type="button" class="primary" onclick="setStatus(' + r.id + ', \'approved\')">Approve</button>';
    }
    if (r.status !== "flagged") {
      html += '<button type="button" onclick="setStatus(' + r.id + ', \'flagged\')">Flag</button>';
    }
    html += '<button type="button" class="danger" onclick="deleteResource(' + r.id + ')">Delete</button>';
    html += "</div></div>";
  }

  modList.innerHTML = html;
}

function setStatus(id, newStatus) {
  const resources = getResources();
  for (let i = 0; i < resources.length; i++) {
    if (resources[i].id === id) {
      resources[i].status = newStatus;
      break;
    }
  }
  saveResources(resources);
  modMsg.innerHTML = '<div class="message">Resource marked as ' + escapeHtml(newStatus) + ".</div>";
  renderModeration();
}

function deleteResource(id) {
  const resources = getResources();
  const updated = [];
  for (let i = 0; i < resources.length; i++) {
    if (resources[i].id !== id) {
      updated.push(resources[i]);
    }
  }
  saveResources(updated);
  modMsg.innerHTML = '<div class="message">Resource deleted.</div>';
  renderModeration();
}

statusFilter.addEventListener("change", renderModeration);
resetBtn.addEventListener("click", function () {
  resetDemoData();
  modMsg.innerHTML = '<div class="message">Demo data has been reset.</div>';
  renderModeration();
});

renderModeration();
