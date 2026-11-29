(() => {
    "use strict";

    const nameData = {
        modern: {
            last: [
                "佐藤", "鈴木", "高橋", "田中", "伊藤",
                "渡辺", "山本", "中村", "小林", "加藤",
                "吉田", "山田", "佐々木", "山口", "松本",
                "井上", "木村", "林", "清水", "斎藤",
                "森", "池田", "橋本", "阿部", "石川"
            ],
            first: [
                "陽翔", "蓮", "湊", "悠真", "樹",
                "陽菜", "凛", "結衣", "葵", "美月",
                "大和", "蒼", "莉子", "咲良", "結月",
                "悠", "楓", "光", "千尋", "優",
                "颯太", "芽依", "紬", "奏", "柚希"
            ]
        },

        traditional: {
            last: [
                "藤原", "橘", "源", "平", "近衛",
                "一条", "九条", "西園寺", "徳川", "北条",
                "武田", "上杉", "毛利", "島津", "伊達",
                "足利", "細川", "大友", "今川", "長宗我部"
            ],
            first: [
                "信長", "秀吉", "家康", "義経", "政宗",
                "小夜", "千代", "菊乃", "梅乃", "桜子",
                "宗一郎", "清正", "直政", "雪乃", "静",
                "弥生", "千鶴", "雅", "龍之介", "文乃"
            ]
        },

        neutral: {
            last: [
                "朝倉", "相沢", "水野", "神崎", "黒川",
                "白石", "藤堂", "桐谷", "成瀬", "早瀬",
                "篠原", "月島", "東雲", "結城", "七瀬",
                "雨宮", "一ノ瀬", "如月", "瀬名", "冬木"
            ],
            first: [
                "蒼", "凪", "光", "悠", "瑞希",
                "千尋", "泉", "薫", "遥", "真琴",
                "翼", "澪", "伊織", "律", "晶",
                "梓", "環", "奏", "碧", "渚"
            ]
        },

        fantasy: {
            last: [
                "アストリア", "エルドラ", "ヴァレン",
                "グランツ", "ルミナス", "ノクターン",
                "フェルゼン", "アルカディア", "セレス",
                "ヴァルハイト", "ミストリア", "ドラグーン",
                "エルフィード", "クロノス", "ヴェルディア"
            ],
            first: [
                "アルト", "ルシア", "レオン", "エリア",
                "シオン", "リリア", "カイル", "セリア",
                "ノア", "フィリア", "クロード", "エル",
                "ユリウス", "ミリア", "ゼノ"
            ]
        }
    };

    let generatedNames = [];
    let toastTimer = null;

    const styleSelect = document.getElementById("style");
    const countSelect = document.getElementById("count");
    const nameList = document.getElementById("nameList");
    const resultCount = document.getElementById("resultCount");
    const toast = document.getElementById("toast");

    function randomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    function generateNames() {
        const style = styleSelect.value;
        const count = Number(countSelect.value);
        const data = nameData[style];

        if (!data) {
            showToast("名前の種類を選択してください。");
            return;
        }

        const names = new Set();
        const maxCombinations = data.last.length * data.first.length;

        if (count > maxCombinations) {
            showToast("生成可能な名前の数を超えています。");
            return;
        }

        while (names.size < count) {
            const lastName = randomItem(data.last);
            const firstName = randomItem(data.first);

            names.add(`${lastName} ${firstName}`);
        }

        generatedNames = Array.from(names);
        displayNames();
    }

    function displayNames() {
        nameList.replaceChildren();

        resultCount.textContent = `${generatedNames.length}人`;

        if (generatedNames.length === 0) {
            const empty = document.createElement("li");
            empty.className = "empty-message";
            empty.textContent = "ここに生成された名前が表示されます。";
            nameList.appendChild(empty);
            return;
        }

        generatedNames.forEach(name => {
            const li = document.createElement("li");
            li.className = "name-item";

            const span = document.createElement("span");
            span.className = "name-text";
            span.textContent = name;

            const button = document.createElement("button");
            button.className = "copy-button";
            button.textContent = "コピー";

            button.addEventListener("click", () => {
                copyText(name);
            });

            li.append(span, button);
            nameList.appendChild(li);
        });
    }

    async function copyText(text) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const textarea = document.createElement("textarea");

                textarea.value = text;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";

                document.body.appendChild(textarea);
                textarea.select();

                const success = document.execCommand("copy");
                textarea.remove();

                if (!success) {
                    throw new Error("コピーに失敗しました。");
                }
            }

            showToast("コピーしました。");
        } catch {
            showToast("コピーできませんでした。");
        }
    }

    function copyAll() {
        if (generatedNames.length === 0) {
            showToast("先に名前を生成してください。");
            return;
        }

        copyText(generatedNames.join("\n"));
    }

    function downloadCSV() {
        if (generatedNames.length === 0) {
            showToast("先に名前を生成してください。");
            return;
        }

        const rows = [
            ["名前"],
            ...generatedNames.map(name => [name])
        ];

        const csv = "\uFEFF" + rows
            .map(row => row.map(value => {
                return `"${String(value).replace(/"/g, '""')}"`;
            }).join(","))
            .join("\r\n");

        const blob = new Blob([csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "生成された名前.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        showToast("CSVを保存しました。");
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        if (toastTimer !== null) {
            clearTimeout(toastTimer);
        }

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    }

    document.getElementById("generateButton")
        .addEventListener("click", generateNames);

    document.getElementById("copyAllButton")
        .addEventListener("click", copyAll);

    document.getElementById("csvButton")
        .addEventListener("click", downloadCSV);

    displayNames();
})();
