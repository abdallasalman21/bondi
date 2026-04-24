let workBtns = document.querySelectorAll(".works-li .works-link");

workBtns.forEach((workBtn) => {
  workBtn.addEventListener("click", () => {
    workBtns.forEach((btn) => {
      btn.classList.remove("active", "btn", "main-btn");
    });
    workBtn.classList.toggle("active");
    workBtn.classList.toggle("btn");
    workBtn.classList.toggle("main-btn");
  });
});

