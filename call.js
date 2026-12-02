(() => {
    "use strict";
    const status = document.getElementById("status");
    const phone = document.getElementById("phone");
    const call = document.getElementById("call");
    const hint = document.getElementById("hint");

    function openPhone() {
        phone.hidden = call.hidden = hint.hidden = true;
        call.removeAttribute("href");
        phone.textContent = "";
        // Read only the fragment: the number is not sent to the static web server.
        const parameters = new URLSearchParams(location.hash.slice(1).replaceAll("+", "%2B"));
        const values = parameters.getAll("phone");
        const raw = values.length === 1 ? values[0].trim() : "";
        // Reject extensions, USSD codes, scripts, and arbitrary URI schemes.
        if (!raw || raw.length > 40 || !/^[+0-9 ()-]+$/.test(raw)) {
            status.textContent = "ลิงก์ไม่มีเบอร์โทรศัพท์ที่ถูกต้อง กรุณาตรวจลิงก์ใน Discord";
            return;
        }
        const number = raw.replace(/[ ()-]/g, "");
        let target;
        if (/^0[1-9][0-9]{7,8}$/.test(number)) {
            target = "+66" + number.slice(1);
        } else if (/^[+][1-9][0-9]{7,14}$/.test(number)) {
            target = number;
        } else {
            status.textContent = "เบอร์ไม่ถูกต้อง ใช้เบอร์ไทย 9–10 หลัก หรือเบอร์สากลที่มีรหัสประเทศ";
            return;
        }
        phone.textContent = raw;
        call.href = "tel:" + target;
        phone.hidden = call.hidden = hint.hidden = false;
        status.textContent = "กำลังเปิดแอปโทรศัพท์ หากไม่เปิดอัตโนมัติให้กดปุ่มด้านล่าง";
        try {
            window.location.replace(call.href);
        } catch {
            status.textContent = "กรุณากดปุ่มด้านล่างเพื่อเปิดแอปโทรศัพท์";
        }
    }
    window.addEventListener("hashchange", openPhone);
    openPhone();
})();