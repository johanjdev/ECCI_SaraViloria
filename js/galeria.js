const modal = document.getElementById("imgModal");
const title = document.getElementById("modalTitle");
const desc = document.getElementById("modalDesc");

const items = document.querySelectorAll(".gallery-item");
const closeBtn = document.querySelector(".close-btn");

items.forEach(item => {

    item.addEventListener("click", () => {

        title.textContent = item.dataset.title;
        desc.textContent = item.dataset.desc;

        modal.classList.add("active");
    });

});

closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});