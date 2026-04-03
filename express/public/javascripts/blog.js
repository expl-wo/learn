
// 简单的交互功能
document.addEventListener("DOMContentLoaded", function () {
    // 平滑滚动到锚点
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    });

    // 添加阅读时间估算
    const articles = document.querySelectorAll("article p");
    articles.forEach((paragraph) => {
        const text = paragraph.textContent;
        const wordCount = text.length;
        const readingTime = Math.ceil(wordCount / 200); // 假设每分钟阅读200字

        const meta = paragraph.parentElement.querySelector(".article-meta");
        if (meta && !meta.querySelector(".reading-time")) {
            const timeElement = document.createElement("span");
            timeElement.className = "reading-time";
            timeElement.textContent = `约${readingTime}分钟阅读`;
            timeElement.style.color = "#7f8c8d";
            timeElement.style.fontSize = "0.9rem";
            meta.appendChild(timeElement);
        }
    });

    // 搜索功能提示（简单示例）
    console.log("博客页面已加载完成！");
});