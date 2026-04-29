import { ArrowLeft, MessageCircle, ShoppingBag, Sparkles, Star } from "lucide-react";
import { STORE } from "../config/store";

export default function Hero() {
  return (
    <section className="hero-v9 clean-sales-hero">
      <div className="container clean-sales-hero-grid">
        <div className="clean-sales-hero-copy">
          <span className="hero-v9-kicker">
            <Sparkles size={18} />
            Fashion Store
          </span>

          <h1>لبس بناتي شيك وسهل تطلبيه على واتساب</h1>

          <p>
            اختاري المنتج، المقاس، واللون. ابعتي الطلب على واتساب ونأكد لك التفاصيل بسرعة.
          </p>

          <div className="hero-v9-actions">
            <a href="#products" className="primary-btn">
              <ShoppingBag size={19} />
              شوفي المنتجات
              <ArrowLeft size={18} />
            </a>

            <a
              href={`https://wa.me/${STORE.whatsappNumber}`}
              className="whatsapp-btn"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} />
              اطلبي على واتساب
            </a>
          </div>

          <div className="clean-sales-points">
            <span>
              <Star size={15} />
              عروض يومية
            </span>
            <span>مقاسات وألوان</span>
            <span>تأكيد سريع</span>
          </div>
        </div>

        <div className="clean-sales-hero-card">
          <strong>FASHION10</strong>
          <span>خصم 10% على الطلبات المناسبة</span>
          <a href="#products">ابدئي التسوق</a>
        </div>
      </div>
    </section>
  );
}
