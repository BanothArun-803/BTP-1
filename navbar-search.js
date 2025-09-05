// // Example data with page links
// const data = [
//   { name: "Genes", url: "genes.html" },
//   { name: "Organisms", url: "organisms.html" },
//   { name: "Popset Isolate Sequences", url: "popset-isolate-sequences.html" },
//   { name: "Genomic Sequences", url: "genomic-sequences.html" },
//   { name: "Genomic Segments", url: "genomic-segments.html" },
//   { name: "SNPs", url: "snps.html" },
//   { name: "ESTs", url: "ests.html" },
//   { name: "Metabolic Pathways", url: "metabolic-pathways.html" },
//   { name: "Compounds", url: "compounds.html" },
//   { name: "Support", url: "support.html" },
//   { name: "Downloads", url: "downloads.html" },
//   { name: "Resources", url: "resources.html" },
//   { name: "Help", url: "help.html" },
//   { name: "Contact Us", url: "contact.html" }
// ];

// const searchInput = document.getElementById('navbar-search-input');
// const suggestionsBox = document.getElementById('search-suggestions');

// searchInput.addEventListener('input', function() {
//   const value = this.value.trim().toLowerCase();
//   suggestionsBox.innerHTML = '';
//   if (value.length === 0) {
//     suggestionsBox.classList.remove('active');
//     return;
//   }
//   const filtered = data.filter(item => item.name.toLowerCase().includes(value));
//   if (filtered.length === 0) {
//     suggestionsBox.classList.remove('active');
//     return;
//   }
//   filtered.forEach(item => {
//     const li = document.createElement('li');
//     const a = document.createElement('a');
//     a.textContent = item.name;
//     a.href = item.url;
//     a.style.display = "block";
//     a.style.color = "#222";
//     a.style.textDecoration = "none";
//     li.appendChild(a);
//     suggestionsBox.appendChild(li);
//   });
//   suggestionsBox.classList.add('active');
// });

// // Hide suggestions when clicking outside
// document.addEventListener('click', function(e) {
//   if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
//     suggestionsBox.classList.remove('active');
//   }
// });






const data = [
  { name: "Genes", url: "genes.html" },
  { name: "Organisms", url: "organisms.html" },
  { name: "Popset Isolate Sequences", url: "popset-isolate-sequences.html" },
  { name: "Genomic Sequences", url: "genomic-sequences.html" },
  { name: "Genomic Segments", url: "genomic-segments.html" },
  { name: "SNPs", url: "snps.html" },
  { name: "ESTs", url: "ests.html" },
  { name: "Metabolic Pathways", url: "metabolic-pathways.html" },
  { name: "Compounds", url: "compounds.html" },
  { name: "Support", url: "support.html" },
  { name: "Downloads", url: "downloads.html" },
  { name: "Resources", url: "resources.html" },
  { name: "Help", url: "help.html" },
  { name: "Contact Us", url: "contact.html" }
];

const searchInput = document.getElementById('navbar-search-input');
const suggestionsBox = document.getElementById('search-suggestions');

searchInput.addEventListener('input', function() {
  const value = this.value.trim().toLowerCase();
  suggestionsBox.innerHTML = '';
  if (value.length === 0) {
    suggestionsBox.classList.remove('active');
    return;
  }
  const filtered = data.filter(item => item.name.toLowerCase().includes(value));
  if (filtered.length === 0) {
    const li = document.createElement('li');
    li.textContent = "No result found";
    li.style.color = "#888";
    li.style.cursor = "default";
    suggestionsBox.appendChild(li);
    suggestionsBox.classList.add('active');
    return;
  }
  filtered.forEach(item => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.textContent = item.name;
    a.href = item.url;
    a.style.display = "block";
    a.style.color = "#222";
    a.style.textDecoration = "none";
    li.appendChild(a);
    suggestionsBox.appendChild(li);
  });
  suggestionsBox.classList.add('active');
});

// Hide suggestions when clicking outside
document.addEventListener('click', function(e) {
  if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
    suggestionsBox.classList.remove('active');
  }
});