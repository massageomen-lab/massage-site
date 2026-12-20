// رقم الواتساب - غيّريه لرقمك الحقيقي (بدون + أو مسافات)
const WHATSAPP_NUMBER = "96800000000";

// Animation for cards
const cards = document.querySelectorAll('.card, .review');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

cards.forEach(c => {
  c.style.opacity = '0';
  c.style.transform = 'translateY(30px)';
  c.style.transition = 'all .6s ease';
  observer.observe(c);
});

// بناء رسالة الواتساب من بيانات النموذج
function buildWhatsAppMessage(formData) {
  let msg = "🌿 *طلب حجز جديد - مساج أومن*\n\n";

  // بيانات الزبون
  msg += "👤 *بيانات الزبون:*\n";
  msg += `• الاسم: ${formData.get('name') || '—'}\n`;
  if (formData.get('age')) msg += `• العمر: ${formData.get('age')}\n`;
  if (formData.get('height')) msg += `• الطول: ${formData.get('height')} سم\n`;
  if (formData.get('weight')) msg += `• الوزن: ${formData.get('weight')} كجم\n`;
  if (formData.get('phone')) msg += `• الهاتف: ${formData.get('phone')}\n`;

  // التاريخ المرضي
  const medical = formData.getAll('medical');
  msg += "\n❤️ *التاريخ المرضي:*\n";
  if (medical.length > 0) {
    medical.forEach(m => msg += `• ${m}\n`);
  } else {
    msg += "• لا يوجد\n";
  }
  if (formData.get('medical_details')) {
    msg += `• تفاصيل إضافية: ${formData.get('medical_details')}\n`;
  }

  // الخدمة
  msg += `\n🪷 *الخدمة المطلوبة:* ${formData.get('service') || '—'}\n`;

  // الموعد
  msg += `\n📅 *موعد الحجز:*\n`;
  msg += `• التاريخ: ${formData.get('date') || '—'}\n`;
  msg += `• الوقت: ${formData.get('time') || '—'}\n`;

  // ملاحظات
  if (formData.get('notes')) {
    msg += `\n✏️ *ملاحظات:* ${formData.get('notes')}\n`;
  }

  // الموافقات
  msg += "\n✅ *الموافقات:*\n";
  msg += `• المساج: ${formData.get('consent_massage') ? 'نعم' : 'لا'}\n`;
  msg += `• الحجامة: ${formData.get('consent_cupping') ? 'نعم' : 'لا'}\n`;

  return msg;
}

function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  window.open(url, '_blank');
}

// إرسال النموذج
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const message = buildWhatsAppMessage(formData);
  openWhatsApp(message);
});

// زر التخطي
document.getElementById('skipBtn').addEventListener('click', function() {
  const simpleMsg = "السلام عليكم، أبي أحجز موعد مساج/حجامة 🌿";
  openWhatsApp(simpleMsg);
});
