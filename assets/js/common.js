
(() => {
    const isToolPage = location.pathname.includes("/tools/");
    const base = isToolPage ? "../../" : "./";

    const navItems = [
        { name: "ホーム", path: "" },
        { name: "チーム分け", path: "tools/team-split/" },
        { name: "シャッフル", path: "tools/shuffle/" },
        { name: "名前生成", path: "tools/name-generator/" }
    ];

    const currentPath = location.pathname;

    const header = document.createElement("header");
    header.className = "site-header";

    header.innerHTML = `
        <div class="header-inner">
            <a class="site-logo" href="${base}">
                Utility <span>Tools</span>
            </a>

            <nav class="site-nav" aria-label="メインナビゲーション">
                ${navItems.map(item => {
                    const href = base + item.path;
                    const active = item.path === ""
                        ? !isToolPage
                        : currentPath.includes("/" + item.path);

                    return `
                        <a href="${href}"
                           class="${active ? "active" : ""}">
                            ${item.name}
                        </a>
                    `;
                }).join("")}
            </nav>
        </div>
    `;

    document.body.prepend(header);

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.textContent = "Utility Tools | herprolog";

    document.body.appendChild(footer);
})();
