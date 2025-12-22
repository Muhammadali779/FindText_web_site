(function() {
    const textInput = document.getElementById("textInput");
    const searchWord = document.getElementById("searchWord");
    const replaceWord = document.getElementById("replaceWord");
    const searchBtn = document.getElementById("searchBtn");
    const replaceBtn = document.getElementById("replaceBtn");
    const clearBtn = document.getElementById("clearBtn");
    const copyBtn = document.getElementById("copyBtn");
    const info = document.getElementById("info");
    const resultPreview = document.getElementById("resultPreview");
    const occurrencesList = document.getElementById("occurrences");
    const matchMode = document.getElementById("matchMode");

    // Matn statistikasi
    textInput.addEventListener("input", () => {
        const text = textInput.value;
        document.getElementById("charCount").textContent = text.length;
        document.getElementById("wordCount").textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
    });

    function escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function getRegex() {
        const word = searchWord.value;
        if (!word) return null;

        let pattern = matchMode.value === "whole" ? 
            `\\b${escapeRegExp(word)}\\b` : 
            matchMode.value === "regex" ? word : escapeRegExp(word);
        
        try {
            return new RegExp(pattern, "gi");
        } catch (e) {
            info.innerHTML = "❌ Noto'g'ri RegExp formati!";
            return null;
        }
    }

    // Qidiruv funksiyasi
    searchBtn.addEventListener("click", () => {
        const text = textInput.value;
        const re = getRegex();

        if (!text || !re) {
            info.innerHTML = "⚠️ Iltimos, matn va qidirilayotgan so'zni kiriting.";
            return;
        }

        const matches = [...text.matchAll(re)];
        
        if (matches.length === 0) {
            info.style.color = "#ef4444";
            info.innerHTML = "❌ Hech narsa topilmadi.";
            resultPreview.innerText = text;
            occurrencesList.innerHTML = "";
        } else {
            info.style.color = "#10b981";
            info.innerHTML = `✅ Topildi: <b>${matches.length}</b> marta`;
            
            // Belgilash
            const highlighted = text.replace(re, m => `<span class="mark">${m}</span>`);
            resultPreview.innerHTML = highlighted;

            // Ro'yxatni shakllantirish
            occurrencesList.innerHTML = matches.map((m, i) => 
                `<li>#${i+1} — indeks: [${m.index}]</li>`
            ).join('');
        }
    });

    // Almashtirish funksiyasi
    replaceBtn.addEventListener("click", () => {
        const text = textInput.value;
        const re = getRegex();
        const repText = replaceWord.value;

        if (!text || !re) return;

        const newText = text.replace(re, repText);
        textInput.value = newText;
        
        info.style.color = "#10b981";
        info.innerHTML = "✨ Matn muvaffaqiyatli tahrirlandi!";
        resultPreview.innerHTML = `<i>Mana taxrirlangan matnni qabul qilib oling:</i><br><br>${newText}`;
    });

    // Nusxa olish
    copyBtn.addEventListener("click", () => {
        const content = textInput.value;
        if (!content) return;

        navigator.clipboard.writeText(content).then(() => {
            const originalIcon = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
            copyBtn.style.background = "#fff";
            setTimeout(() => {
                copyBtn.innerHTML = originalIcon;
                copyBtn.style.background = "var(--green)";
            }, 2000);
        });
    });

    // Tozalash
    clearBtn.addEventListener("click", () => {
        textInput.value = "";
        searchWord.value = "";
        replaceWord.value = "";
        resultPreview.innerHTML = "";
        occurrencesList.innerHTML = "";
        info.innerHTML = "";
        document.getElementById("charCount").textContent = "0";
        document.getElementById("wordCount").textContent = "0";
    });

})();