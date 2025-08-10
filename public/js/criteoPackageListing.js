
window.criteo_q = window.criteo_q || [];
var deviceType = /iPad/.test(navigator.userAgent) ? "t" : /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(navigator.userAgent) ? "m" : "d";
window.criteo_q.push(
    { event: "setAccount", account: 95815 },
    { event: "setSiteType", type: deviceType },
    {
        event: "viewList",
        item: ["##Product Id 1##", "##Product Id 2##", "##Product Id 3##"],
        category: "##Category Id##",
        keywords: "##Search Keyword##"
    }
);