const helpForm = document.getElementById("help-form");
const helpList = document.getElementById("help-list");

helpForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const type = document.getElementById("help-type").value;
  const description = document.getElementById("description").value;

  const li = document.createElement("li");
  li.textContent = `${name} - ${type}: ${description}`;
  helpList.appendChild(li);

  helpForm.reset();
});
