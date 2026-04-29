import { ImagePlus, Link, RefreshCw, Save, Trash2, UploadCloud } from "lucide-react";
import { useState } from "react";
import { HOME_IMAGE_SLOTS, emptyHomeImages } from "../config/homeImages";
import { isSupabaseConfigured } from "../lib/supabase";
import { saveHomeImagesSupabase, uploadSiteImage } from "../services/supabaseService";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("تعذر قراءة الصورة"));
    reader.readAsDataURL(file);
  });
}

function mergeImages(homeImages) {
  return { ...emptyHomeImages, ...(homeImages || {}) };
}

export default function AdminHomeImages({ homeImages = {}, setHomeImages = null }) {
  const [uploadingSlot, setUploadingSlot] = useState("");
  const [message, setMessage] = useState("");
  const [localImages, setLocalImages] = useState(mergeImages(homeImages));

  const images = mergeImages({
    ...localImages,
    ...(homeImages || {}),
  });

  async function persist(nextImages, successMessage = "تم حفظ الصورة بنجاح") {
    const cleanImages = mergeImages(nextImages);

    setLocalImages(cleanImages);
    localStorage.setItem("fashion_home_images", JSON.stringify(cleanImages));

    if (typeof setHomeImages === "function") {
      setHomeImages(cleanImages);
    }

    if (isSupabaseConfigured) {
      await saveHomeImagesSupabase(cleanImages);
    }

    setMessage(successMessage);
  }

  async function updateSlot(key, value) {
    const nextImages = { ...images, [key]: value };

    try {
      await persist(nextImages, value ? "تم حفظ الصورة بنجاح" : "تم إفراغ المكان");
    } catch (error) {
      setMessage(
        error.message?.includes("site_settings")
          ? "لازم تشغل SQL الكامل أو جدول site_settings الأول في Supabase."
          : error.message || "حدث خطأ أثناء حفظ صور الواجهة"
      );
    }
  }

  async function handleUpload(key, file) {
    if (!file) return;

    const maxSize = 6 * 1024 * 1024;
    if (file.size > maxSize) {
      setMessage("حجم الصورة كبير. اختار صورة أقل من 6MB.");
      return;
    }

    setUploadingSlot(key);
    setMessage("");

    try {
      // عرض فوري داخل الكارت
      const preview = await fileToDataUrl(file);
      const previewImages = { ...images, [key]: preview };
      setLocalImages(previewImages);

      if (typeof setHomeImages === "function") {
        setHomeImages(previewImages);
      }

      if (isSupabaseConfigured) {
        const imageUrl = await uploadSiteImage(file);
        await persist({ ...images, [key]: imageUrl }, "تم رفع الصورة وحفظها بنجاح");
      } else {
        await persist(previewImages, "تم حفظ الصورة محليًا. اربط Supabase علشان تظهر لكل الزوار.");
      }
    } catch (error) {
      setMessage(
        error.message ||
          "الصورة ظهرت مؤقتًا لكن رفعها على Supabase فشل. تأكد من Bucket product-images."
      );
    } finally {
      setUploadingSlot("");
    }
  }

  async function clearSlot(key) {
    await updateSlot(key, "");
  }

  async function clearAll() {
    if (!confirm("هل تريد حذف كل صور الواجهة؟")) return;

    try {
      await persist(emptyHomeImages, "تم حذف كل صور الواجهة");
    } catch (error) {
      setMessage(error.message || "حدث خطأ أثناء حذف صور الواجهة");
    }
  }

  return (
    <section className="admin-home-images">
      <div className="admin-home-images-head">
        <div>
          <span>
            <ImagePlus size={18} />
            صور الواجهة
          </span>
          <h2>إدارة صور الصفحة الرئيسية</h2>
          <p>
            ارفعي صور الواجهة من هنا. بعد الرفع هتظهر فورًا في الكارت، وبعد الحفظ هتظهر في الصفحة الرئيسية.
          </p>
        </div>

        <button type="button" className="reset-btn" onClick={clearAll}>
          <Trash2 size={18} />
          حذف كل الصور
        </button>
      </div>

      {message && <div className="admin-home-images-message">{message}</div>}

      {!isSupabaseConfigured && (
        <div className="admin-home-images-warning">
          أنت في الوضع المحلي، الصور هتظهر على نفس المتصفح فقط. للظهور لكل الزوار اربط Supabase وشغّل SQL الكامل.
        </div>
      )}

      <div className="admin-home-images-grid">
        {HOME_IMAGE_SLOTS.map((slot) => (
          <article className="admin-home-image-card" key={slot.key}>
            <div className="home-image-preview">
              {images[slot.key] ? (
                <img src={images[slot.key]} alt={slot.label} />
              ) : (
                <div>
                  <ImagePlus size={26} />
                  <span>لا توجد صورة</span>
                </div>
              )}
            </div>

            <div className="home-image-info">
              <h3>{slot.label}</h3>
              <p>{slot.hint}</p>

              <label className="upload-btn home-image-upload-btn">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={(e) => handleUpload(slot.key, e.target.files?.[0])}
                />
                <UploadCloud size={17} />
                {uploadingSlot === slot.key ? "جاري الرفع..." : "رفع صورة"}
              </label>

              <div className="home-image-url-row">
                <Link size={16} />
                <input
                  value={images[slot.key] || ""}
                  onChange={(e) => {
                    const nextImages = { ...images, [slot.key]: e.target.value };
                    setLocalImages(nextImages);
                    if (typeof setHomeImages === "function") setHomeImages(nextImages);
                  }}
                  placeholder="أو ضعي رابط الصورة"
                />
              </div>

              <div className="home-image-actions">
                <button type="button" onClick={() => updateSlot(slot.key, images[slot.key] || "")}>
                  <Save size={16} />
                  حفظ
                </button>
                <button type="button" className="danger-btn" onClick={() => clearSlot(slot.key)}>
                  <RefreshCw size={16} />
                  إفراغ المكان
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
