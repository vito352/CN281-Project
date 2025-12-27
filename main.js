 



// ================= Dynamic year & theme load =================
document.addEventListener("DOMContentLoaded", () => {
    // الحصول على عنصر HTML الذي يحتوي على السنة
    const y = document.getElementById("year");
    
    // إذا كان العنصر موجود، ضع السنة الحالية فيه
    if (y) y.textContent = new Date().getFullYear();

    // تحميل الثيم المحفوظ مسبقًا من المتصفح
    const theme = localStorage.getItem("theme");
    
    // إذا كان الثيم غامق، أضف الكلاس "dark" للجسم
    if (theme === "dark") document.body.classList.add("dark");
});

// ================= Theme toggle =================
function toggleTheme() {
    // تبديل الكلاس "dark" عند الجسم (body)
    document.body.classList.toggle("dark");

    // حفظ الثيم الحالي في localStorage
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
}

// ================= Storage helpers =================

// حفظ قيمة في localStorage بصيغة JSON
function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// تحميل قيمة من localStorage وتحويلها من JSON
function load(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// حذف قيمة من localStorage
function remove(key) {
    localStorage.removeItem(key);
}
