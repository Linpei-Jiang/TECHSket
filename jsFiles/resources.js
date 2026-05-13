window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const header = document.getElementById("header");
    if (!header) return;

    if (scrollY > window.innerHeight - 200) {
        header.classList.add("transparent");
    } else {
        header.classList.remove("transparent");
    }
});

const btns = document.querySelectorAll('.btn');
const items = document.querySelectorAll('.postContentBox .post');

btns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Toggle active button
        btns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const category = this.dataset.category;

        // Filter items
        items.forEach(item => {
            if (category === "All" || item.dataset.category === category) {
                item.style.display = "flex";
            } else {
                item.style.display = "none";
            }
        });
    });
});
