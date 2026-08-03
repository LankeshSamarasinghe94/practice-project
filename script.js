// Tiny demo script — good for practicing small edits and PRs

let clickCount = 0;

const counterButton = document.getElementById("counter-btn");

counterButton.addEventListener("click", function () {
  clickCount += 1;
  counterButton.textContent = `Clicked ${clickCount} times`;
});
