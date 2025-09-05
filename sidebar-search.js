const sidebarData = [
    { name: "Organisms", url: "organisms.html" },
    { name: "Genes", url: "genes.html" },
    { name: "Popset Isolate Sequences", url: "popset-isolate-sequences.html" },
    { name: "Genomic Sequences", url: "genomic-sequences.html" },
    { name: "Genomic Segments", url: "genomic-segments.html" },
    { name: "SNPs", url: "snps.html" },
    { name: "ESTs", url: "ests.html" },
    { name: "Metabolic Pathways", url: "metabolic-pathways.html" },
    { name: "Compounds", url: "compounds.html" }
];

const sidebarInput = document.querySelector('.search-filter');
const sidebarList = document.querySelector('.search-list');

sidebarInput.addEventListener('input', function () {
    const value = this.value.trim().toLowerCase();
    sidebarList.innerHTML = '';
    const filtered = sidebarData.filter(item => item.name.toLowerCase().includes(value));
    if (filtered.length === 0) {
        const li = document.createElement('li');
        li.textContent = "No result found";
        li.style.color = "#888";
        sidebarList.appendChild(li);
        return;
    }
    filtered.forEach(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.textContent = item.name;
        a.href = item.url;
        li.appendChild(a);
        sidebarList.appendChild(li);
    });
});


// document.getElementById('organisms-link').addEventListener('click', function (e) {
//     e.preventDefault(); // Prevent navigation
//     const sublist = document.getElementById('organism-sublist');
//     sublist.style.display = (sublist.style.display === 'none' || sublist.style.display === '') ? 'block' : 'none';
// });
document.getElementById('organisms-link').addEventListener('click', function(e) {
    e.preventDefault(); // Prevent navigation
    const sublist = document.getElementById('organism-sublist');
    const triangle = document.getElementById('organisms-triangle');
    const isOpen = sublist.style.display === 'block';
    sublist.style.display = isOpen ? 'none' : 'block';
    triangle.classList.toggle('open', !isOpen);
});