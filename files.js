/* =====================================================================
   ملف الملفات — هنا بتضيف الملفات والروابط اللي تظهر في المربعات.

   1) ارفع الملف داخل فولدر الصفحة:
        files/survey/   files/pdf/   files/presentation/   files/project/
   2) انسخ واحد من الأمثلة تحت وحطه جوه القايمة بتاعة الصفحة
      (وشيل علامة // من قدامه).

   ملف محلي:
     { file: "files/pdf/دليل-الطوارئ.pdf",
       title: { ar: "دليل الطوارئ", en: "Emergency guide" },
       desc:  { ar: "دليل مختصر للإسعافات الأولية.", en: "A short first-aid guide." } },

   رابط خارجي (Google Form / Drive / يوتيوب):
     { href: "https://forms.gle/xxxxxxxx",
       title: { ar: "استبيان الوعي بالمخاطر", en: "Risk awareness survey" },
       desc:  { ar: "اضغط للإجابة على الأسئلة.", en: "Click to answer the questions." },
       label: { ar: "فتح الاستبيان", en: "Open survey" },   // اختياري: نص الزرار
       badge: "FORM" },                                      // اختياري: الكلمة اللي في المربع

   ملحوظات:
   - title و desc اختياريين. لو مفيش title بيتاخد اسم الملف.
   - ممكن تكتب title كنص عادي: title: "دليل الطوارئ"
   - الصور (png/jpg/webp) بتظهر كمعاينة داخل المربع.
   - لو القايمة فاضية بتظهر رسالة "أضف المحتوى هنا".
   ===================================================================== */

window.SITE_FILES = {
  survey: [
    // { href: "https://forms.gle/xxxxxxxx", title: { ar: "الاستبيان", en: "Survey" }, label: { ar: "فتح الاستبيان", en: "Open survey" }, badge: "FORM" },
  ],

  pdf: [
    // { file: "files/pdf/guide.pdf", title: { ar: "دليل الطوارئ", en: "Emergency guide" } },
  ],

  presentation: [
    // { file: "files/presentation/presentation.pptx", title: { ar: "عرض المشروع", en: "Project presentation" } },
  ],

  project: [
    // { file: "files/project/photo1.jpg", title: { ar: "صورة من التنفيذ", en: "Project photo" } },
  ],
};
