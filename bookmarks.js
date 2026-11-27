const bookmarkList = document.getElementById("bookmarkList");

function renderBookmarks() {
  const ids = getBookmarks();
  const resources = getResources();
  const savedItems = [];

  for (let i = 0; i < resources.length; i++) {
    if (ids.indexOf(resources[i].id) !== -1) {
      savedItems.push(resources[i]);
    }
  }

  if (savedItems.length === 0) {
    bookmarkList.innerHTML = '<p>No bookmarks yet. Visit <a href="index.html">Browse Resources</a> to save items.</p>';
    return;
  }

  let html = "";
  for (let i = 0; i < savedItems.length; i++) {
    const r = savedItems[i];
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
    html += '<button type="button" onclick="removeSaved(' + r.id + ')">Remove Bookmark</button>';
    html += "</div></div>";
  }

  bookmarkList.innerHTML = html;
}

function removeSaved(id) {
  toggleBookmark(id);
  renderBookmarks();
}

renderBookmarks();
