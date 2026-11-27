const previewContainer = document.getElementById("previewContainer");
const previewMsg = document.getElementById("previewMsg");

function getResourceId() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("id"), 10);
}

function isSafeUrl(url) {
  return /^https?:\/\//i.test(url);
}

function renderPreview() {
  const id = getResourceId();
  const resources = getResources();
  let item = null;

  for (let i = 0; i < resources.length; i++) {
    if (resources[i].id === id) {
      item = resources[i];
      break;
    }
  }

  if (!item) {
    previewContainer.innerHTML = "<p>Resource not found.</p>";
    return;
  }

  const saved = isBookmarked(item.id);
  let linkHtml = "None";
  if (item.url && isSafeUrl(item.url)) {
    linkHtml = '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(item.url) + "</a>";
  } else if (item.url) {
    linkHtml = escapeHtml(item.url);
  }

  const fileHtml = item.fileName
    ? escapeHtml(item.fileName) + " (" + escapeHtml(item.fileSize) + ")"
    : "No file attached";

  let html = "<table>";
  html += "<tr><th>Title</th><td>" + escapeHtml(item.title) + "</td></tr>";
  html += "<tr><th>Category</th><td>" + escapeHtml(item.category) + "</td></tr>";
  html += "<tr><th>Course Tag</th><td>" + escapeHtml(item.course) + "</td></tr>";
  html += "<tr><th>Uploaded By</th><td>" + escapeHtml(item.author) + "</td></tr>";
  html += "<tr><th>Date Added</th><td>" + escapeHtml(item.date) + "</td></tr>";
  html += "<tr><th>Status</th><td><span class='status'>" + escapeHtml(item.status) + "</span></td></tr>";
  html += "<tr><th>Average Rating</th><td>" + escapeHtml(getAverageRating(item.ratings)) + "</td></tr>";
  html += "<tr><th>External Link</th><td>" + linkHtml + "</td></tr>";
  html += "<tr><th>Attached File</th><td>" + fileHtml + "</td></tr>";
  html += "<tr><th>Description</th><td>" + escapeHtml(item.description) + "</td></tr>";
  html += "</table>";

  html += '<div class="controls">';
  html += '<label for="ratingSelect">Rate this resource: </label>';
  html += '<select id="ratingSelect">';
  html += '<option value="5">5 - Excellent</option>';
  html += '<option value="4">4 - Good</option>';
  html += '<option value="3">3 - Average</option>';
  html += '<option value="2">2 - Poor</option>';
  html += '<option value="1">1 - Not Useful</option>';
  html += "</select>";
  html += '<button type="button" class="primary" onclick="submitRating(' + item.id + ')">Submit Rating</button>';
  html += '<button type="button" onclick="toggleSave(' + item.id + ')">' + (saved ? "Remove Bookmark" : "Bookmark") + "</button>";
  html += '<button type="button" onclick="flagResource(' + item.id + ')">Report</button>';
  html += "</div>";

  previewContainer.innerHTML = html;
}

function submitRating(id) {
  const score = parseInt(document.getElementById("ratingSelect").value, 10);
  const resources = getResources();
  for (let i = 0; i < resources.length; i++) {
    if (resources[i].id === id) {
      resources[i].ratings.push(score);
      break;
    }
  }
  saveResources(resources);
  previewMsg.innerHTML = '<div class="message">Thank you! Your rating was saved.</div>';
  renderPreview();
}

function toggleSave(id) {
  const added = toggleBookmark(id);
  previewMsg.innerHTML = '<div class="message">' + (added ? "Added to bookmarks." : "Removed from bookmarks.") + "</div>";
  renderPreview();
}

function flagResource(id) {
  const resources = getResources();
  for (let i = 0; i < resources.length; i++) {
    if (resources[i].id === id) {
      resources[i].status = "flagged";
      break;
    }
  }
  saveResources(resources);
  previewMsg.innerHTML = '<div class="message">Resource flagged for moderation review.</div>';
  renderPreview();
}

renderPreview();
