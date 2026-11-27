const uploadForm = document.getElementById("uploadForm");
const uploadMsg = document.getElementById("uploadMsg");

function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

uploadForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;
  const course = document.getElementById("course").value.trim().toUpperCase();
  const author = document.getElementById("author").value.trim();
  const url = document.getElementById("url").value.trim();
  const description = document.getElementById("description").value.trim();
  const fileInput = document.getElementById("fileInput");
  const file = fileInput.files[0];

  if (!url && !file) {
    uploadMsg.innerHTML = '<div class="message">Please enter a Resource Link or attach a file.</div>';
    return;
  }

  const resources = getResources();
  let nextId = 1;
  for (let i = 0; i < resources.length; i++) {
    if (resources[i].id >= nextId) {
      nextId = resources[i].id + 1;
    }
  }

  const newResource = {
    id: nextId,
    title: title,
    category: category,
    course: course,
    author: author,
    date: new Date().toISOString().slice(0, 10),
    url: url,
    fileName: file ? file.name : "",
    fileSize: file ? formatSize(file.size) : "",
    description: description,
    ratings: [],
    status: "pending"
  };

  resources.push(newResource);
  saveResources(resources);
  uploadForm.reset();

  uploadMsg.innerHTML =
    '<div class="message">Resource submitted! It is now pending review on the <a href="moderation.html">Moderation page</a>.</div>';
});
