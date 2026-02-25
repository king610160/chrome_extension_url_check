// 封裝成一個立即執行的函式
(function() {
    const whiteListSet = new Set(['com', 'net', 'org', 'gov', 'edu', 'io', 'co', 'tw']);
    const dangerousKeywords = ['mvdis', 'fetc', 'gov', 'ebill'];
    
    try {
        const host = window.location.hostname.toLowerCase();
        const parts = host.split('.');
        const last1 = parts[parts.length - 1];
        const last2 = parts[parts.length - 2];

        let isSafe = true;

        // 1. 基本網域檢查
        if (!whiteListSet.has(last1)) {
            isSafe = false;
        } 
        else if (last1 === 'tw' && parts.length >= 2) {
            if (!whiteListSet.has(last2)) {
                isSafe = false;
            }
        }

        // 2. 關鍵字偽裝檢查 (例如 fetc.something.com)
        const isImpersonating = dangerousKeywords.some(key => host.includes(key));
        const isOfficial = host.endsWith('.gov.tw') || host.endsWith('fetc.net.tw');
        
        if (isImpersonating && !isOfficial) {
            isSafe = false;
        }

        // 3. 執行警告
        if (!isSafe) {
            console.warn(`[防詐警報] 偵測到可疑網域: ${host}`);
            // 在網頁最上方顯示一個顯眼的紅色橫幅
            const banner = document.createElement('div');
            banner.style.cssText = "position:fixed; top:0; left:0; width:100%; background:red; color:white; text-align:center; z-index:2147483647; padding:15px; font-weight:bold; font-size:20px; cursor:pointer;";
            banner.innerText = "⚠️ 警告：此網站並非官方網域，請勿輸入信用卡或個人資料！(點擊關閉)";
            banner.onclick = () => banner.remove();
            document.body.prepend(banner);
        }

    } catch (e) {
        console.error("插件執行錯誤", e);
    }
})();