# Product Upload Fix

تم إصلاح مشكلة توقف رفع صورة المنتج عند:
جاري رفع الصورة...

الجديد:
- يظهر Preview للصورة فورًا داخل لوحة التحكم.
- لو Supabase متصل، يرفع الصورة على Bucket product-images.
- يوجد Timeout بعد 25 ثانية بدل التعليق.
- يظهر سبب الخطأ في اللوحة.

مهم في Supabase:
- لازم Bucket اسمه product-images موجود.
- لازم Storage policies مفعلة كما في ملف SQL الأساسي.

بعد فك الضغط:
npm install
npm run dev
