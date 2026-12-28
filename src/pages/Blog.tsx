import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/page-header";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { blogPosts } from "@/data/blogPosts";
import { SEO } from "@/components/SEO";
import { BlogCoverImage } from "@/components/blog/BlogCover";

const listingTitles: Record<string, string> = {
  "idrar-yolu-enfeksiyonlari-paneli":
    "İdrar Yolu Enfeksiyonları Paneli ( Bio-Speedy Urinary Tract Infections qPCR Panel )",
  "cinsel-yolla-bulasan-enfeksiyonlar-paneli":
    "Cinsel Yolla Bulaşan Enfeksiyonlar ( Bioksen Sexually Transmitted Infections Panel STD )",
  "hpv-testi":
    "İnsan Papilloma Virüsü ( Bio-Speedy Human Papillomavirus High-Risk qPCR Panel )",
  "solunum-yolu-enfeksiyonlari-paneli": "Solunum Yolu Enfeksiyonları",
  "mtb-ntm-qpcr-kiti":
    "Bio-Speedy MTB/NTM qPCR Kit Tuberculosis (Tüberküloz ve Tüberküloz Dışı Mikobakterilerin Moleküler Tanısı)",
  "gastrointestinal-enfeksiyonlar-paneli":
    "Bio-Speedy Gastroenteritis RT-qPCR MX-24L Panel (Geniş Kapsamlı Gastrointestinal Enfeksiyonlar Moleküler Tanı Paneli)",
  "tropikal-ates-enfeksiyonlari-paneli":
    "Bio-Speedy Tropical Fever RT-qPCR Panel (Tropikal ve Vektör Kaynaklı Enfeksiyonlarda Geniş Kapsamlı Moleküler Tanı)",
  "p-tau217-testi": "P-tau217 Testi Nedir?",
  "gastropanel-testi": "GastroPanel Testi Nedir? Ne Zaman Yapılmalıdır?",
};

type ListingPost = (typeof blogPosts)[number] & {
  listingTitle: string;
  listingExcerpt: string;
};

const listingPosts: ListingPost[] = blogPosts.map((post) => ({
  ...post,
  listingTitle: listingTitles[post.slug] ?? post.title,
  listingExcerpt: post.excerpt.replace(/^Gastropanel\b/, "GastroPanel"),
}));

const categories = [
  "Tümü",
  "Sindirim Sistemi",
  "Cinsel Sağlık",
  "Enfeksiyonlar",
  "Hormon ve Metabolizma",
  "Check-up ve Tarama",
  "Gebelik ve Üreme Sağlığı",
  "Kan Testleri",
];

// Öne çıkanlar: ilki büyük kart, diğer ikisi yanında küçük kart olarak gösterilir.
const FEATURED_SLUGS = [
  "solunum-yolu-enfeksiyonlari-paneli",
  "p-tau217-testi",
  "gastrointestinal-enfeksiyonlar-paneli",
];

// Uzun teknik başlıklı panel yazıları için listelerde kullanılan kısa başlıklar.
const shortTitles: Record<string, string> = {
  "gastrointestinal-enfeksiyonlar-paneli": "Gastrointestinal Enfeksiyonlar Paneli",
  "idrar-yolu-enfeksiyonlari-paneli": "İdrar Yolu Enfeksiyonları Paneli",
  "cinsel-yolla-bulasan-enfeksiyonlar-paneli": "Cinsel Yolla Bulaşan Enfeksiyonlar Paneli",
  "hpv-testi": "HPV Testi (Yüksek Riskli Panel)",
  "solunum-yolu-enfeksiyonlari-paneli": "Solunum Yolu Enfeksiyonları Paneli",
  "mtb-ntm-qpcr-kiti": "MTB/NTM Tüberküloz Testi",
  "tropikal-ates-enfeksiyonlari-paneli": "Tropikal Ateş Paneli",
  "p-tau217-testi": "P-tau217 Testi Nedir?",
};

const displayTitle = (post: ListingPost) => shortTitles[post.slug] ?? post.listingTitle;

const GROUP_PREVIEW_COUNT = 4;

const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const shortMonths = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

function parseDate(date?: string) {
  const match = date?.match(/(\d{1,2})\s+(\S+)\s+(\d{4})/);
  if (!match) return { time: Number.MAX_SAFE_INTEGER, short: "" };
  const monthIndex = months.indexOf(match[2]);
  if (monthIndex < 0) return { time: 0, short: "" };
  return {
    time: new Date(Number(match[3]), monthIndex, Number(match[1])).getTime(),
    short: `${shortMonths[monthIndex]} ${match[3]}`,
  };
}

const byNewest = (a: ListingPost, b: ListingPost) => parseDate(b.date).time - parseDate(a.date).time;

const featuredPosts = FEATURED_SLUGS
  .map((slug) => listingPosts.find((post) => post.slug === slug))
  .filter((post): post is ListingPost => Boolean(post));

const groupedPosts = categories
  .filter((cat) => cat !== "Tümü")
  .map((name) => ({
    name,
    posts: listingPosts.filter((post) => post.category === name).sort(byNewest),
  }))
  .filter((group) => group.posts.length > 0);

const categoryCount = (cat: string) =>
  cat === "Tümü" ? listingPosts.length : listingPosts.filter((post) => post.category === cat).length;

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase("tr");
  const isFiltering = activeCategory !== "Tümü" || normalizedQuery.length > 0;

  const filteredPosts = listingPosts
    .filter((post) => {
      const matchesCategory = activeCategory === "Tümü" || post.category === activeCategory;
      const matchesSearch =
        !normalizedQuery ||
        [post.listingTitle, post.title, post.listingExcerpt]
          .some((text) => text.toLocaleLowerCase("tr").includes(normalizedQuery));
      return matchesCategory && matchesSearch;
    })
    .sort(byNewest);

  const [mainFeatured, ...sideFeatured] = featuredPosts;

  return (
    <Layout>
      <SEO
        title="Sağlık Blogu"
        description="Laboratuvar testleri, sağlık kontrolleri ve güncel sağlık konuları hakkında bilgilendirici içerikleri okuyun."
        path="/blog"
      />
      <PageHeader
        title="Blog"
        description="Testler, belirtiler ve sonuçlar hakkında uzmanlarımızın hazırladığı yazılar."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className="border-b border-border bg-card">
        <div className="container-wide flex flex-col gap-5 py-8">
          <div className="flex max-w-md flex-col gap-1.5">
            <label htmlFor="blog-search" className="text-sm font-semibold text-muted-foreground">
              Test ya da konu ara
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-700" aria-hidden="true" />
              <Input
                id="blog-search"
                type="search"
                placeholder="Örn. HPV, D vitamini, SIBO…"
                className="h-12 pl-10 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <nav aria-label="Konular" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`h-10 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm transition-colors ${
                    active
                      ? "border-primary bg-primary font-semibold text-primary-foreground"
                      : "border-border bg-card font-medium text-foreground hover:border-primary/40"
                  }`}
                >
                  {cat} · {categoryCount(cat)}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      <div className="container-wide flex flex-col gap-14 py-10 md:py-14">
        {isFiltering ? (
          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="heading-4">
                {filteredPosts.length > 0 ? `${filteredPosts.length} yazı bulundu` : "Sonuç bulunamadı"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("Tümü");
                  setSearchQuery("");
                }}
                className="text-sm font-semibold text-teal-800 hover:underline"
              >
                Filtreyi temizle
              </button>
            </div>
            {filteredPosts.length > 0 && (
              <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {filteredPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-primary-light/50"
                    >
                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="text-xs font-semibold text-primary">{post.category}</span>
                        <span className="font-semibold leading-snug text-foreground group-hover:text-primary">
                          {displayTitle(post)}
                        </span>
                        <span className="line-clamp-1 text-sm text-muted-foreground">{post.listingExcerpt}</span>
                      </div>
                      <span className="shrink-0 whitespace-nowrap pt-5 text-xs text-muted-foreground">
                        {parseDate(post.date).short || "Yeni"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : (
          <>
            {mainFeatured && (
              <section className="flex flex-col gap-5">
                <h2 className="heading-4">Öne çıkanlar</h2>
                <div className="grid gap-6 lg:grid-cols-5">
                  <Link
                    to={`/blog/${mainFeatured.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card card-hover lg:col-span-3"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                      <BlogCoverImage
                        src={mainFeatured.image}
                        alt={displayTitle(mainFeatured)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col gap-2.5 p-6">
                      <span className="self-start rounded-full bg-accent-light px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-teal-800">
                        {mainFeatured.date ? mainFeatured.category : "Yeni test"}
                      </span>
                      <h3 className="font-heading text-2xl font-bold leading-tight text-foreground group-hover:text-primary">
                        {displayTitle(mainFeatured)}
                      </h3>
                      <p className="body-base line-clamp-2">{mainFeatured.listingExcerpt}</p>
                      <span className="flex items-center gap-2 text-sm font-semibold text-teal-800">
                        Yazıyı oku
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                  <div className="flex flex-col gap-6 lg:col-span-2">
                    {sideFeatured.map((post) => (
                      <Link
                        key={post.slug}
                        to={`/blog/${post.slug}`}
                        className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-card card-hover"
                      >
                        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 lg:aspect-auto lg:min-h-[150px] lg:flex-1">
                          <BlogCoverImage
                            src={post.image}
                            alt={displayTitle(post)}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5 px-5 py-4">
                          <span className="text-xs font-semibold text-primary">{post.category}</span>
                          <h3 className="font-heading text-xl font-bold leading-snug text-foreground group-hover:text-primary">
                            {displayTitle(post)}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            )}

            <section className="flex flex-col gap-5">
              <h2 className="heading-4">Konulara göre yazılar</h2>
              <div className="gap-5 md:columns-2 lg:columns-3">
                {groupedPosts.map((group) => {
                  const expanded = expandedGroups[group.name];
                  const visible = expanded ? group.posts : group.posts.slice(0, GROUP_PREVIEW_COUNT);
                  const hiddenCount = group.posts.length - GROUP_PREVIEW_COUNT;
                  return (
                    <div key={group.name} className="mb-5 flex break-inside-avoid flex-col rounded-2xl border border-border bg-card px-2 pb-3 pt-2">
                      <div className="flex items-center justify-between px-3.5 pb-2.5 pt-3.5">
                        <h3 className="font-heading text-lg font-bold text-foreground">{group.name}</h3>
                        <span className="text-xs font-semibold text-muted-foreground">{group.posts.length} yazı</span>
                      </div>
                      <ul>
                        {visible.map((post) => (
                          <li key={post.slug} className="border-t border-border/70">
                            <Link
                              to={`/blog/${post.slug}`}
                              className="flex items-start justify-between gap-3 rounded-lg px-3.5 py-3 text-foreground transition-colors hover:bg-primary-light/50 hover:text-primary"
                            >
                              <span className="font-medium leading-snug">{displayTitle(post)}</span>
                              <span className="shrink-0 whitespace-nowrap pt-0.5 text-xs text-muted-foreground">
                                {parseDate(post.date).short || "Yeni"}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {hiddenCount > 0 && (
                        <button
                          type="button"
                          aria-expanded={Boolean(expanded)}
                          onClick={() => setExpandedGroups((prev) => ({ ...prev, [group.name]: !expanded }))}
                          className="self-start px-3.5 pt-3 text-sm font-semibold text-teal-800 hover:underline"
                        >
                          {expanded ? "Daha az göster" : `${hiddenCount} yazı daha →`}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        <section className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-primary p-8 text-primary-foreground">
          <div className="flex max-w-2xl flex-col gap-1.5">
            <h2 className="font-heading text-2xl font-bold">Hangi testi yaptırmanız gerektiğinden emin değil misiniz?</h2>
            <p className="text-primary-foreground/85">Şikayetinizi anlatın, uzmanlarımız size uygun testi önersin.</p>
          </div>
          <Link
            to="/iletisim"
            className="flex h-12 items-center rounded-xl bg-white px-6 text-sm font-bold text-primary transition-colors hover:bg-primary-light"
          >
            Bize ulaşın
          </Link>
        </section>
      </div>
    </Layout>
  );
}
