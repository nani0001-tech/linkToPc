let searchElement = document.getElementById("searchInput");
let loadingcontent = document.getElementById("spinner");
let resultContainer = document.getElementById("searchResults");


function displaycontent(title, description, link) {
    //loadingcontent.classList.toggle("d-none");
    let resultItem = document.createElement("div");
    resultItem.classList.add("result-item");
    let titleElement = document.createElement("h3");
    titleElement.textContent = title;
    let descriptionElement = document.createElement("p");
    descriptionElement.textContent = description;
    let linkElement = document.createElement("a");
    linkElement.href = link;
    linkElement.textContent = "Read more";
    linkElement.target = "_blank";
    resultItem.appendChild(titleElement);
    resultItem.appendChild(descriptionElement);
    resultItem.appendChild(linkElement);
    resultContainer.appendChild(resultItem);

}
function displayResults(event) {
    if (event.key === "Enter") {
        resultContainer.textContent = "";
        loadingcontent.classList.toggle("d-none");
        let searchTerm = searchElement.value;
        //loadingcontent.classList.toggle("d-none");
        fetch("https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srsearch=" + searchTerm)
        .then(response => response.json())
        .then(data => {
      let results = data.query.search;
        loadingcontent.classList.toggle("d-none");
        
         results.forEach(item => {
          let title = item.title;
          let description = item.snippet.replace(/<[^>]*>?/gm, '');
          let link = "https://en.wikipedia.org/?curid=" + item.pageid;
          displaycontent(title, description, link);
        //   console.log("Title:", title);
        //   console.log("Link:", link);
        //   console.log("Description:", description);
        //   console.log("----------------------");
      });
  });


}











}
searchElement.addEventListener("keydown", displayResults);