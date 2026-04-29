import { Filter, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import ProductCard from "./ProductCard";

const categories = ["الكل", "فساتين", "أطقم", "بلوزات", "كاجوال", "عبايات", "إكسسوارات"];

export default function ProductsSection({
  products = [],
  loading = false,
  activeCategory = "الكل",
  setActiveCategory = () => {},
  search = "",
  setSearch = () => {},
  sort = "newest",
  setSort = () => {},
  onAdd = () => {},
  onView = () => {},
  isFavorite = () => false,
  onToggleWishlist = () => {},
}) {
  const safeProducts = Array.isArray(products) ? products.filter(Boolean) : [];

  return (
    <section className="products-section section-padding" id="products">
      <div className="container">
        <div className="section-heading products-heading">
          <span className="section-label">
            <Sparkles size={17} />
            المنتجات
          </span>
          <h2>اختاري الستايل اللي يناسبك</h2>
          <p>منتجات واضحة، سعر مباشر، وإضافة سريعة للسلة أو الطلب على واتساب.</p>
        </div>

        <div className="products-toolbar">
          <div className="products-search">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحثي عن منتج..."
            />
          </div>

          <div className="products-sort">
            <SlidersHorizontal size={18} />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">الأحدث</option>
              <option value="low">السعر الأقل</option>
              <option value="high">السعر الأعلى</option>
              <option value="rating">الأعلى تقييمًا</option>
            </select>
          </div>
        </div>

        <div className="category-pills">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              <Filter size={14} />
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="products-empty">جاري تحميل المنتجات...</div>
        ) : safeProducts.length ? (
          <div className="products-grid">
            {safeProducts.map((product, index) => (
              <ProductCard
                key={product.id || `${product.name}-${index}`}
                product={product}
                onAdd={onAdd}
                onView={onView}
                isFavorite={isFavorite(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="products-empty">
            لا توجد منتجات حاليًا. أضيفي منتجات من لوحة التحكم.
          </div>
        )}
      </div>
    </section>
  );
}
