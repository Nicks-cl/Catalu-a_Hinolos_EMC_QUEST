(function () {
  const themeButtons = document.querySelectorAll(".theme-button");
  if (!themeButtons.length) {
    return;
  }

  function setTheme(theme) {
    document.body.dataset.theme = theme;
    localStorage.setItem("libraryTheme", theme);
    themeButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
    });
  }

  setTheme(localStorage.getItem("libraryTheme") === "light" ? "light" : "dark");
  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setTheme(button.dataset.themeChoice);
    });
  });
})();
