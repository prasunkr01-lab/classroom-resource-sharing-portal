const STORAGE_KEY = "classroom_portal_resources_v1";
const BOOKMARK_KEY = "classroom_portal_bookmarks_v1";

const DEFAULT_RESOURCES = [
  {
    id: 1,
    title: "CS101 Data Structures Notes",
    category: "Notes",
    course: "CS101",
    author: "Prof. Sharma",
    date: "2026-10-12",
    url: "https://example.com/cs101-notes.pdf",
    fileName: "cs101_trees_graphs.pdf",
    fileSize: "1.4 MB",
    description: "Lecture summary covering arrays, linked lists, stacks, queues, trees, and basic graph traversal.",
    ratings: [5, 4, 5],
    status: "approved"
  },
  {
    id: 2,
    title: "Lab Report Word Template",
    category: "Templates",
    course: "PHY102",
    author: "A. Verma",
    date: "2026-10-18",
    url: "https://example.com/lab-template.docx",
    fileName: "physics_lab_template.docx",
    fileSize: "240 KB",
    description: "Standard formatting template for physics lab submissions with observation tables and error analysis.",
    ratings: [4, 4],
    status: "approved"
  },
  {
    id: 3,
    title: "Visualizing Calculus Derivatives",
    category: "Links",
    course: "MATH201",
    author: "Dr. Patel",
    date: "2026-10-25",
    url: "https://www.khanacademy.org/math/calculus-1",
    fileName: "",
    fileSize: "",
    description: "Interactive lessons and practice problems for limits, derivatives, and chain rule.",
    ratings: [5, 5, 4],
    status: "approved"
  },
  {
    id: 4,
    title: "Midterm Study Checklist",
    category: "Study Resources",
    course: "ENG105",
    author: "R. Nair",
    date: "2026-11-02",
    url: "",
    fileName: "eng105_midterm_guide.txt",
    fileSize: "18 KB",
    description: "Essay structure checklist, APA/MLA citation rules, and sample thesis statements.",
    ratings: [4],
    status: "approved"
  },
  {
    id: 5,
    title: "SQL Practice Cheat Sheet",
    category: "Notes",
    course: "CS204",
    author: "K. Mehta",
    date: "2026-11-10",
    url: "https://example.com/sql-cheatsheet",
    fileName: "",
    fileSize: "",
    description: "Quick reference for SELECT, JOIN, GROUP BY, and subqueries for database lab exam.",
    ratings: [],
    status: "pending"
  },
  {
    id: 6,
    title: "Unverified Exam Link",
    category: "Links",
    course: "CS101",
    author: "Anonymous",
    date: "2026-11-12",
    url: "https://example.com/unverified",
    fileName: "",
    fileSize: "",
    description: "Claimed past paper link flagged by a student for faculty review.",
    ratings: [1],
    status: "flagged"
  }
];

function getResources() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_RESOURCES));
    return DEFAULT_RESOURCES.slice();
  }
  return JSON.parse(raw);
}

function saveResources(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function resetDemoData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_RESOURCES));
  localStorage.setItem(BOOKMARK_KEY, JSON.stringify([1]));
}

function getBookmarks() {
  const raw = localStorage.getItem(BOOKMARK_KEY);
  if (!raw) {
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify([1]));
    return [1];
  }
  return JSON.parse(raw);
}

function isBookmarked(id) {
  const list = getBookmarks();
  return list.indexOf(id) !== -1;
}

function toggleBookmark(id) {
  const list = getBookmarks();
  const idx = list.indexOf(id);
  if (idx === -1) {
    list.push(id);
  } else {
    list.splice(idx, 1);
  }
  localStorage.setItem(BOOKMARK_KEY, JSON.stringify(list));
  return idx === -1;
}

function getAverageRating(ratings) {
  if (!ratings || ratings.length === 0) {
    return "No ratings yet";
  }
  let sum = 0;
  for (let i = 0; i < ratings.length; i++) {
    sum += ratings[i];
  }
  const avg = (sum / ratings.length).toFixed(1);
  return avg + " / 5 (" + ratings.length + ")";
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
