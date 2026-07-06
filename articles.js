const articles = [
    {
        link: "post.html",
        imgSrc: "images/blog1.png",
        imgAlt: "blog1",
        dateAttr: "2022-07-23",
        dateDisplay: "JULY 23, 2022",
        title: "Blog one",
        description: "I'm excited to start a new learning journey as a Scrimba Bootcamp student! After several months of learning in the Scrimba Bootcamp."
    },
    {
        link: "post.html",
        imgSrc: "images/blog2.png",
        imgAlt: "blog2",
        dateAttr: "2022-07-23",
        dateDisplay: "JULY 23, 2022",
        title: "Blog two",
        description: "Continuing my journey in the Scrimba Bootcamp! Learning so much and meeting amazing peers."
    },
    {
        link: "post.html",
        imgSrc: "images/blog3.png",
        imgAlt: "blog3",
        dateAttr: "2022-07-23",
        dateDisplay: "JULY 23, 2022",
        title: "Blog three",
        description: "Reflecting on my progress in the Scrimba Bootcamp and the skills I've gained."
    },
    {
        link: "post.html",
        imgSrc: "images/blog4.png",
        imgAlt: "blog4",
        dateAttr: "2022-07-23",
        dateDisplay: "JULY 23, 2022",
        title: "Blog four",
        description: "Sharing my experience and insights from the Scrimba Bootcamp."
    },
    {
        link: "post.html",
        imgSrc: "images/blog5.png",
        imgAlt: "blog5",
        dateAttr: "2022-07-23",
        dateDisplay: "JULY 23, 2022",
        title: "Blog five",
        description: "Exploring new technologies and how they can enhance my web development skills."
    },
    {
        link: "post.html",
        imgSrc: "images/blog6.png",
        imgAlt: "blog6",
        dateAttr: "2022-07-23",
        dateDisplay: "JULY 23, 2022",
        title: "Blog six",
        description: "Reflecting on my journey and the milestones I've achieved."
    },
    {
        link: "post.html",
        imgSrc: "images/blog7.png",
        imgAlt: "blog7",
        dateAttr: "2022-07-23",
        dateDisplay: "JULY 23, 2022",
        title: "Blog seven",
        description: "Sharing my experience and insights from the Scrimba Bootcamp."
    }
];

const MOBILE_PREVIEW_LIMIT = 3;
const DESKTOP_PREVIEW_LIMIT = 6;

document.addEventListener("DOMContentLoaded", function() {
    const container = document.getElementById("articles-container");
    const btnElement = document.getElementById("load-more-btn");

    if (!container) {
        return;
    }

    container.innerHTML = articles.map(article => `
        <div class="article-listing blog">
            <a href="${article.link}">
                <img src="${article.imgSrc}" alt="${article.imgAlt}">
            </a>
            <div class="article-content">
                <time datetime="${article.dateAttr}">${article.dateDisplay}</time>
                <h2>${article.title}</h2>
                <p>${article.description}</p>
            </div>
        </div>
    `).join("");

    if (!btnElement) {
        return;
    }

    if (articles.length <= MOBILE_PREVIEW_LIMIT || articles.length <= DESKTOP_PREVIEW_LIMIT) {
        btnElement.style.display = 'none';
        return;
    }

    btnElement.addEventListener('click', function() {
        const expanded = container.classList.toggle('show-all-mobile');
        const expandedDesktop = container.classList.toggle('show-all-desktop');
        btnElement.textContent = expanded || expandedDesktop ? 'Show Less' : 'View More';
    });
});
