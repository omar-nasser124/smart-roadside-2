/* =========================================================
   جافا سكريبت بسيط — 4 حاجات بس
   ========================================================= */

// 1) أي فورم عليه class="demo-form": بنمنع إعادة تحميل الصفحة ونطلّع رسالة
document.querySelectorAll('.demo-form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();                         // امنع تحميل الصفحة
    alert(form.dataset.msg || 'تم بنجاح ✅');   // الرسالة من data-msg
    form.reset();                               // فضّي الخانات
  });
});

// 2) البحث في قطع الغيار: بنخفي أي قطعة مش مطابقة للكلمة
var search = document.getElementById('partSearch');
if (search) {
  search.addEventListener('input', function () {
    var q = search.value.trim().toLowerCase();
    document.querySelectorAll('.part-item').forEach(function (item) {
      var match = item.textContent.toLowerCase().includes(q);
      item.style.display = match ? '' : 'none';
    });
  });
}

// 3) صفحة التسجيل: بنظهر الحقول الإضافية حسب نوع الحساب
var roleSelect = document.getElementById('rRole');
if (roleSelect) {
  roleSelect.addEventListener('change', function () {
    document.querySelectorAll('.role-extra').forEach(function (box) {
      box.hidden = box.dataset.role !== roleSelect.value;
    });
  });
}

// 4) الدخول/التسجيل: بنوديك للوحة التحكم حسب نوع الحساب
var pages = { user: 'user.html', mechanic: 'mechanic.html', parts: 'parts.html', tow: 'tow.html' };
document.querySelectorAll('.go-dashboard').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    location.href = pages[form.querySelector('select').value];
  });
});
