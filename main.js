const accordionItems = document.querySelectorAll(".accordion-item");

for (let i = 0; i < accordionItems.length; i++) {

    const item = accordionItems[i];

    const button = item.querySelector(".accordion-button");

    button.addEventListener("click", function () {
        item.classList.toggle("active");
    });
}