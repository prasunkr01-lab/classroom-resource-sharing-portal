const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const courseFilter = document.getElementById("courseFilter");
const clearBtn = document.getElementById("clearBtn");
const resourceList = document.getElementById("resourceList");
const statusMsg = document.getElementById("statusMsg");

function populateCourses(resources) {
  const current = courseFilter.value;
  const courses = [];
  for (let i = 0; i < resources.length; i++) {
    const r = resources[i];
    if (r.status === "approved" && courses.indexOf(r.course) === -1) {
      courses.push(r.course);
    }
  }
  courses.sort();

  let html = '<option value="All">All Courses</option>';
  for (let i = 0; i < courses.length; i++) {
    html += '<option value="' + escapeHtml(courses[i]) + '">' + escapeHtml(courses[i]) + "</option>";
  }
  courseFilter.innerHTML = html;
  if (courses.indexOf(current) !== -1) {
    courseFilter.value = current;
  }
}

function renderResources() {
  const resources = getResources();
  populateCourses(resources);

  const query = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const course = courseFilter.value;

  const filtered = [];
  for (let i = 0; i < resources.length; i++) {
    const r = resources[i];
    if (r.status !== "approved") continue;
    if (cat !== "All" && r.category !== cat) continue;
    if (course !== "All" && r.course !== course) continue;

    const hay = (r.title + " " + r.course + " " + r.author + " " + r.description).toLowerCase();
    if (query && hay.indexOf(query) === -1) continue;
    filtered.push(r);
  }

  if (filtered.length === 0) {
    resourceList.innerHTML = "<p>No matching approved resources found.</p>";
    return;
  }

  let html = "";
  for (let i = 0; i < filtered.length; i++) {
    const r = filtered[i];
    const saved = isBookmarked(r.id);
    html += '<div class="card">';
    html += "<h3>" + escapeHtml(r.title) + "</h3>";
    html += '<div class="meta">';
    html += '<span class="tag">' + escapeHtml(r.category) + "</span>";
    html += '<span class="tag">' + escapeHtml(r.course) + "</span>";
    html += "By " + escapeHtml(r.author) + " | Rating: " + escapeHtml(getAverageRating(r.ratings));
    html += "</div>";
    html += "<p>" + escapeHtml(r.description) + "</p>";
    html += '<div class="actions">';
    html += '<a class="btn primary" href="preview.html?id=' + r.id + '">Preview Metadata</a>';
    html += '<button type="button" onclick="handleBookmark(' + r.id + ')">' + (saved ? "Remove Bookmark" : "Bookmark") + "</button>";
    html += '<button type="button" onclick="handleReport(' + r.id + ')">Report</button>';
    html += "</div></div>";
  }
  resourceList.innerHTML = html;
}

function handleBookmark(id) {
  toggleBookmark(id);
  renderResources();
}

function handleReport(id) {
  const resources = getResources();
  for (let i = 0; i < resources.length; i++) {
    if (resources[i].id === id) {
      resources[i].status = "flagged";
      break;
    }
  }
  saveResources(resources);
  statusMsg.innerHTML = '<div class="message">Resource flagged and sent to the Moderation queue.</div>';
  renderResources();
}

searchInput.addEventListener("input", renderResources);
categoryFilter.addEventListener("change", renderResources);
courseFilter.addEventListener("change", renderResources);
clearBtn.addEventListener("click", function () {
  searchInput.value = "";
  categoryFilter.value = "All";
  courseFilter.value = "All";
  renderResources();
});

renderResources();
