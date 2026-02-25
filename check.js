const whiteListSet = new Set(['com', 'net', 'org', 'gov', 'edu', 'io', 'co', 'tw']);
const dangerousKeywords = ['mvdis', 'fetc', 'gov', 'ebill'];

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    if (details.frameId !== 0) return;

    try {
        // 重要：必須從 details.url 取得目標網址
        const urlObj = new URL(details.url);
        const host = urlObj.hostname.toLowerCase();
        
        const parts = host.split('.');
        const last1 = parts[parts.length - 1];
        const last2 = parts.length >= 2 ? parts[parts.length - 2] : "";

        let isSafe = true;

        // 1. 基本網域檢查 (例如 .jp 結尾會因為不在 whiteListSet 而被標記為 false)
        if (!whiteListSet.has(last1)) {
            isSafe = false;
        } 
        // 2. 台灣官網邏輯 (.tw 結尾但倒數第二段不是 gov/net/com 等)
        else if (last1 === 'tw' && parts.length >= 2) {
            if (!whiteListSet.has(last2)) {
                isSafe = false;
            }
        }

        // 3. 關鍵字偽裝檢查
        const isImpersonating = dangerousKeywords.some(key => host.includes(key));
        const isOfficial = host.endsWith('.gov.tw') || host.endsWith('fetc.net.tw');
        
        if (isImpersonating && !isOfficial) {
            isSafe = false;
        }

        // 4. 執行攔截
        if (!isSafe) {
            console.warn("攔截到危險跳轉:", host);
            const warningPage = chrome.runtime.getURL("warning.html") + "?url=" + encodeURIComponent(details.url);
            chrome.tabs.update(details.tabId, { url: warningPage });
        }
    } catch (e) {
        console.error("URL 解析失敗:", e);
    }
}, { url: [{ urlMatches: 'http://*/*' }, { urlMatches: 'https://*/*' }] });