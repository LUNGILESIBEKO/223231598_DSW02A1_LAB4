const pics = document.getElementById("pics");
const favorites = document.getElementById("favorites");

pics.querySelectorAll("img").forEach(img => {
    img.addEventListener("click", function() {
        if (favorites.contains(img)) {
            pics.appendChild(img);
        } else {
            favorites.appendChild(img);
        }
    });
});