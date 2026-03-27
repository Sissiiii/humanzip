const zipTarget = document.getElementById("zipTarget");
const menu = document.getElementById("ctxMenu");
const compressItem = document.getElementById("compressItem");

function openMenuAt(x, y){
  menu.dataset.open = "true";
  menu.setAttribute("aria-hidden", "false");

  const padding = 8;
  const { width, height } = menu.getBoundingClientRect();
  const maxX = window.innerWidth - width - padding;
  const maxY = window.innerHeight - height - padding;

  const clampedX = Math.max(padding, Math.min(x, maxX));
  const clampedY = Math.max(padding, Math.min(y, maxY));

  menu.style.left = clampedX + "px";
  menu.style.top  = clampedY + "px";
}

function closeMenu(){
  menu.dataset.open = "false";
  menu.setAttribute("aria-hidden", "true");
}

zipTarget.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  openMenuAt(e.clientX, e.clientY);
});

document.addEventListener("mousedown", (e) => {
  if (menu.dataset.open === "true" && !menu.contains(e.target)) closeMenu();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

const finderBg = document.getElementById("finderBg");

const bgImg = new Image();
bgImg.src = "./img/finder-bg.jpg";

function updateBgMode(){
  if (!bgImg.naturalWidth || !bgImg.naturalHeight) return;

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const imgAR = bgImg.naturalWidth / bgImg.naturalHeight;
  const viewAR = vw / vh;

  const shouldFit = (vw < bgImg.naturalWidth) || (vh < bgImg.naturalHeight);

  finderBg.classList.toggle("fit", shouldFit);
}

bgImg.onload = updateBgMode;
window.addEventListener("resize", updateBgMode);



compressItem.addEventListener("click", () => {
  closeMenu();

  const wrap = document.getElementById("zipTarget");
  wrap.classList.add("compressing");

  finderBg.classList.add("show");

  // --- Custom Cursor Logic ---
  document.body.classList.add('custom-cursor-active'); // Add a class to the body
  const customCursor = document.getElementById('custom-cursor');
  if (customCursor) {
    customCursor.style.display = 'block'; // Show our custom one
  }

  window.addEventListener('mousemove', (e) => {
    if (customCursor) {
      customCursor.style.left = e.clientX + 'px';
      customCursor.style.top = e.clientY + 'px';
    }
  });
  // --------------------------

  setTimeout(() => {
    wrap.classList.add("hidden");      
    wrap.classList.remove("compressing");
  }, 280);
});



menu.addEventListener("contextmenu", (e) => e.preventDefault());




