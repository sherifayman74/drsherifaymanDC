// زر الوضع الليلي
document.getElementById('darkModeToggle').addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');
    const modeIcon = document.getElementById('modeIcon');
    if (document.body.classList.contains('dark-mode')) {
        modeIcon.classList.remove('fa-sun');
        modeIcon.classList.add('fa-moon');
        this.textContent = ' الوضع النهاري';
    } else {
        modeIcon.classList.remove('fa-moon');
        modeIcon.classList.add('fa-sun');
        this.textContent = ' الوضع الليلي';
    }
});

// حجز موعد بالعيادة
document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const service = document.getElementById('service').value;

    const message = `حجز موعد بالعيادة:\n\nالاسم: ${name}\nالهاتف: ${phone}\nالتاريخ: ${date}\nالخدمة: ${service}`;
    const whatsappLink = `https://wa.me/01551026363?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, '_blank');
});

// حجز استشارة عبر مكالمة فيديو
let vName, vPhone;

document.getElementById('videoConsultationForm').addEventListener('submit', function (e) {
    e.preventDefault();

    vName = document.getElementById('vName').value;
    vPhone = document.getElementById('vPhone').value;

    // عرض رسالة التأكيد
    document.getElementById('confirmationDialog').style.display = 'block';
});

document.getElementById('agreeBtn').addEventListener('click', function () {
    const message = `استشارة عبر مكالمة فيديو:\n\nالاسم: ${vName}\nالهاتف: ${vPhone}`;
    const whatsappLink = `https://wa.me/01551026363?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');
    document.getElementById('confirmationDialog').style.display = 'none';
});

document.getElementById('disagreeBtn').addEventListener('click', function () {
    document.getElementById('confirmationDialog').style.display = 'none';
    window.location.href = '#home'; // إعادة التوجيه إلى الصفحة الرئيسية
});