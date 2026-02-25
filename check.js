const whiteListSet = new Set(['com', 'net', 'org', 'gov', 'edu', 'io', 'co', 'tw']);
const dangerousKeywords = ['mvdis', 'fetc', 'gov', 'ebill'];
const tempAllowList = new Set(); // 暫時放行名單

// 監聽來自 warning.html 的訊息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "allow_once") {
        tempAllowList.add(new URL(request.url).hostname);
        sendResponse({status: "ok"});
    }
});

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
    if (details.frameId !== 0) return;

    try {
        const urlObj = new URL(details.url);
        const host = urlObj.hostname.toLowerCase();

        // 如果在暫時放行名單中，直接跳過檢查
        if (tempAllowList.has(host)) return;

        // 如果是插件內部的頁面，不要攔截
        if (details.url.startsWith(chrome.runtime.getURL(""))) return;

        const parts = host.split('.');
        const last1 = parts[parts.length - 1];
        const last2 = parts.length >= 2 ? parts[parts.length - 2] : "";

        let isSafe = true;

        if (!whiteListSet.has(last1)) {
            isSafe = false;
        } else if (last1 === 'tw' && parts.length >= 2) {
            if (!whiteListSet.has(last2)) {
                isSafe = false;
            }
        }

        const isImpersonating = dangerousKeywords.some(key => host.includes(key));
        const isOfficial = host.endsWith('.gov.tw') || host.endsWith('fetc.net.tw');
        
        if (isImpersonating && !isOfficial) {
            isSafe = false;
        }

        if (!isSafe) {
            const warningPage = chrome.runtime.getURL("warning.html") + "?url=" + encodeURIComponent(details.url);
            chrome.tabs.update(details.tabId, { url: warningPage });
        }
    } catch (e) {
        console.error(e);
    }
}, { url: [{ urlMatches: 'http://*/*' }, { urlMatches: 'https://*/*' }] });