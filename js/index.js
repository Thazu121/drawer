    const menuBtn = document.getElementById("menuBtn");
    const drawer = document.getElementById("drawer");
    const overlay = document.getElementById("overlay");
    const closeBtn = document.getElementById("closeBtn");

    menuBtn.addEventListener("click", () => {
      drawer.classList.add("open");
      overlay.classList.add("show");
    });

    function closeDrawer() {
      drawer.classList.remove("open");
      overlay.classList.remove("show");
    }

    closeBtn.addEventListener("click", closeDrawer);
    overlay.addEventListener("click", closeDrawer);
