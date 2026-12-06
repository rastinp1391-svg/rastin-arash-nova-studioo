(function () {
  var btn = document.getElementById("menuBtn"),
    nav = document.getElementById("navLinks");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var o = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", o);
    });
  }
  document.querySelectorAll(".art img").forEach(function (i) {
    i.addEventListener("error", function () {
      i.remove();
    });
  });
  var grid = document.getElementById("gamesGrid");
  if (!grid) return;
  var cards = [].slice.call(grid.querySelectorAll(".card")),
    q = document.getElementById("searchInput"),
    fb = [].slice.call(document.querySelectorAll(".filter-btn")),
    empty = document.getElementById("emptyState"),
    f = "all";
  function run() {
    var t = q.value.trim().toLowerCase(),
      n = 0;
    cards.forEach(function (c) {
      var ok =
        (f === "all" || c.dataset.category === f) &&
        c.dataset.name.indexOf(t) > -1;
      c.hidden = !ok;
      if (ok) n++;
    });
    empty.hidden = n > 0;
  }
  q.addEventListener("input", run);
  fb.forEach(function (b) {
    b.addEventListener("click", function () {
      fb.forEach(function (x) {
        x.classList.remove("active");
      });
      b.classList.add("active");
      f = b.dataset.filter;
      run();
    });
  });
})();
