
window.criteo_q = window.criteo_q || [];
var deviceType = /iPad/.test(navigator.userAgent) ? "t" :
    /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(navigator.userAgent) ? "m" :
        "d";
window.criteo_q.push(
    { event: "setAccount", account: 95815 },
    { event: "setSiteType", type: deviceType },
    {
        event: "viewBasket", item: [
            { id: "##Product Id##", price: "##Price##", quantity: "##Quantity##" }
        ]
    }
);
