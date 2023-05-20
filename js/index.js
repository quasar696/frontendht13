const url = "https://api.tvmaze.com/search/shows/?q=";

const createshowMarkup = (show, container) => {
  const showDiv = document.createElement("div");
  const showPhoto = document.createElement("img");
  const showInfoDiv = document.createElement("div");
  const showCover = document.createElement("div");
  const showName = document.createElement("h2");
  const showGenres = document.createElement("p");

  showDiv.classList.add("show");
  showPhoto.classList.add("show-avatar");
  showInfoDiv.classList.add("show-info");
  showCover.classList.add("show-cover");
  showName.classList.add("show-name");
  showGenres.classList.add("show-text");

  showDiv.appendChild(showPhoto);
  showDiv.appendChild(showInfoDiv);
  showDiv.appendChild(showCover);
  showCover.appendChild(showPhoto);
  showInfoDiv.appendChild(showName);
  showInfoDiv.appendChild(showGenres);

  showPhoto.src = show.image
    ? show.image.original
    : "https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg?20200913095930";
  showPhoto.alt = `${show.name}`;

  showName.textContent = `${show.name}`;
  showGenres.textContent = `${show.genres}`;

  showDiv.appendChild(showInfoDiv);
  container.appendChild(showDiv);
};

const form = document.querySelector("#searchField");
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const showInput = form.elements.q.value;

  const results = await axios.get(`${url}${showInput}`);

  const showsContainer = document.getElementById("shows");

  clearPreviousSearchResults(showsContainer);

  results.data.map((result) => {
    createshowMarkup(result.show, showsContainer);
  });
});

const clearPreviousSearchResults = (parent) => {
  while (parent.hasChildNodes()) {
    parent.firstChild.remove();
  }
};
