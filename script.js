
// Netflix clone interactions can go here
console.log("Netflix Clone Loaded ✅");

// Example: Auto-scroll movie row
const rows = document.querySelectorAll('.row-posters');

rows.forEach(row => {
  let scrollAmount = 0;
  setInterval(() => {
    row.scrollBy({ left: 200, behavior: "smooth" });
    scrollAmount += 200;
    if (scrollAmount >= row.scrollWidth) {
      row.scrollTo({ left: 0, behavior: "smooth" });
      scrollAmount = 0;
    }
  }, 4000);
});
