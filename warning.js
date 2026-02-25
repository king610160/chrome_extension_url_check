// warning.js
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const targetUrl = urlParams.get('url');
    const displayUrl = document.getElementById('display-url');
    const backBtn = document.getElementById('backBtn');
    const goBtn = document.getElementById('goBtn');

    // 顯示網址
    if (targetUrl) {
        try {
            const domain = new URL(targetUrl).hostname;
            displayUrl.innerText = domain;
        } catch(e) {
            displayUrl.innerText = targetUrl;
        }
    }

    // 回上一頁
    backBtn.onclick = () => {
        if (window.history.length > 1) {
            window.history.go(-1); 
        } else {
            window.close();
        }
    };

    // 堅持前往
    goBtn.onclick = () => {
        chrome.runtime.sendMessage({ action: "allow_once", url: targetUrl }, () => {
            window.location.href = targetUrl;
        });
    };
});