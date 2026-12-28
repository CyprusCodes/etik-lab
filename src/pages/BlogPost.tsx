import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/page-header";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  Calendar,
  User,
  ArrowLeft,
  Share2,
  CheckCircle2,
  FileText,
  Download,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blogPosts";
import { SEO } from "@/components/SEO";
import { Helmet } from "react-helmet-async";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { UrinaryPanelArticle } from "@/components/blog/UrinaryPanelArticle";
import { StiPanelContent } from "@/components/blog/StiPanelContent";
import { HpvPanelContent } from "@/components/blog/HpvPanelContent";
import { RespiratoryPanelContent } from "@/components/blog/RespiratoryPanelContent";
import { BlogDetailCover } from "@/components/blog/BlogCover";
import { BlogContact } from "@/components/blog/BlogContact";
import { MtbNtmContent } from "@/components/blog/MtbNtmContent";
import { GastroenteritisContent } from "@/components/blog/GastroenteritisContent";
import { TropicalFeverContent } from "@/components/blog/TropicalFeverContent";
import { PTau217Content } from "@/components/blog/PTau217Content";

const panelContentByLayout = {
  "sti-panel": StiPanelContent,
  "hpv-panel": HpvPanelContent,
  "respiratory-panel": RespiratoryPanelContent,
  "mtb-ntm": MtbNtmContent,
  "gastroenteritis-panel": GastroenteritisContent,
  "tropical-fever-panel": TropicalFeverContent,
  "p-tau217": PTau217Content,
  "editorial": null,
  "urinary-panel": null,
};

const SITE_URL = "https://etiklab.net";

const turkishMonths: Record<string, string> = {
  Ocak: "01",
  Şubat: "02",
  Mart: "03",
  Nisan: "04",
  Mayıs: "05",
  Haziran: "06",
  Temmuz: "07",
  Ağustos: "08",
  Eylül: "09",
  Ekim: "10",
  Kasım: "11",
  Aralık: "12",
};

function toIsoDate(date: string) {
  const match = date.match(/^(\d{1,2})\s+(\S+)\s+(\d{4})$/);

  if (!match) return undefined;

  const [, day, monthName, year] = match;
  const month = turkishMonths[monthName];

  if (!month) return undefined;

  return `${year}-${month}-${day.padStart(2, "0")}`;
}

function toAbsolutePublicUrl(url: string) {
  try {
    const absoluteUrl = new URL(url, SITE_URL);

    return ["http:", "https:"].includes(absoluteUrl.protocol)
      ? absoluteUrl.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

const blogSeoTitles: Record<string, string> = {
  "solunum-yolu-enfeksiyonlari-paneli": "Solunum Yolu Enfeksiyonları Paneli | Covid, Corona ve Grip PCR Testi",
  "p-tau217-testi": "P-tau217 Testi | Alzheimer (Alzaymır) Kan Testi",
  "d-vitamini-testi": "D Vitamini Testi",
  "kan-tahlili": "Kan Tahlili | Kan Testleri Hakkında Bilgi",
  "bagirsak-hastaliklari": "Bağırsak Hastalıkları ve Bağırsak Sağlığı",
  "sperm-testi": "Sperm Testi (Spermiogram)",
  "kalprotektin-testi": "Kalprotektin Testi | Fekal Kalprotektin",
  "topuk-testi": "Topuk Testi | Yenidoğan Tarama Testi",
  "sibo-testi": "SIBO Testi",
  "gastropanel-testi": "Gastropanel Testi",
  "ure-nefes-testi": "H. pylori C-13 Üre Nefes Testi",
  "idrar-yolu-enfeksiyonu": "İdrar Yolu Enfeksiyonu",
  "laboratuvar-testlerinin-onemi": "Laboratuvar Testlerinin Önemi",
  "kolon-kanseri": "Kolon Kanseri",
  "insulin-direnci": "İnsülin Direnci",
  "colyak-hastaligi": "Çölyak Hastalığı",
  anemi: "Anemi",
  "check-up": "Check-Up",
  diyabet: "Diyabet",
  "beta-hcg": "Beta HCG",
  "tiroid-hastaliklari": "Tiroid Hastalıkları",
  hpv: "HPV",
};

const blogSeoDescriptions: Record<string, string> = {
  "solunum-yolu-enfeksiyonlari-paneli":
    "Covid (Corona), Influenza A (domuz gribi), Influenza B (normal grip) ve diğer solunum yolu etkenlerini tek panelde araştıran, antijen testi ile karşılaştırıldığında daha duyarlı PCR testi.",
  "p-tau217-testi":
    "P-tau217, Alzheimer (Alzaymır) hastalığıyla ilişkili beyin patolojisinin değerlendirilmesinde kullanılan, kanda ölçülebilen bir biyobelirteçtir.",
  "topuk-testi":
    "Topuk Testi (Yenidoğan Tarama Testi), bebeğin topuğundan alınan birkaç damla kanla belirli hastalıkların erken dönemde taranmasına yardımcı olur.",
  "sperm-testi":
    "Sperm Testi (Spermiogram), semen örneği üzerinden sperm sayısı, hareketliliği ve morfolojisinin değerlendirilmesine yardımcı olur.",
  "kan-tahlili":
    "Kan Tahlili; genel sağlık durumunun değerlendirilmesi, hastalıkların araştırılması ve takip süreçlerinin desteklenmesinde kullanılan laboratuvar incelemelerini kapsar.",
};

const blogCtaMessages: Record<string, string> = {
  "sibo-testi":
    "SIBO testi hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "gastropanel-testi":
    "GastroPanel testi hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "ure-nefes-testi":
    "C-13 üre nefes testi hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "idrar-yolu-enfeksiyonu":
    "İdrar yolu enfeksiyonlarında kullanılan laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "laboratuvar-testlerinin-onemi":
    "Laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "kolon-kanseri":
    "Kolon kanseri taramasında kullanılan laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "insulin-direnci":
    "İnsülin direncinin değerlendirilmesinde kullanılan laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "colyak-hastaligi":
    "Çölyak hastalığının değerlendirilmesinde kullanılan laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  anemi:
    "Anemi değerlendirmesinde kullanılan laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "check-up":
    "Check-up paketleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  diyabet:
    "Diyabet takibinde kullanılan laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "beta-hcg":
    "Beta HCG testi hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  "tiroid-hastaliklari":
    "Tiroid fonksiyonlarını değerlendiren laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
  hpv:
    "HPV ile ilgili laboratuvar testleri hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.",
};

const fallbackBlogCtaMessage =
  "Bu içerik hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.";

const blogContactTopics: Record<string, string> = {
  "idrar-yolu-enfeksiyonlari-paneli": "İdrar yolu enfeksiyonları paneli",
  "cinsel-yolla-bulasan-enfeksiyonlar-paneli": "Cinsel yolla bulaşan enfeksiyonlar paneli",
  "hpv-testi": "HPV testi ve genotiplendirme",
  "solunum-yolu-enfeksiyonlari-paneli": "Solunum yolu enfeksiyonları paneli",
  "mtb-ntm-qpcr-kiti": "MTB/NTM qPCR kiti",
  "gastrointestinal-enfeksiyonlar-paneli": "Gastrointestinal enfeksiyonlar paneli",
  "tropikal-ates-enfeksiyonlari-paneli": "Tropikal ateş paneli",
  "p-tau217-testi": "P-tau217 testi",
  "alerji-testleri": "Alerji testleri",
  "hormon-testi": "Hormon testi",
  "cinsel-yolla-bulasan-hastaliklar": "Cinsel yolla bulaşan hastalıklarla ilgili laboratuvar testleri",
  "oral-seks-yoluyla-hastalik-bulasir-mi": "Cinsel yolla bulaşan enfeksiyonlarla ilgili laboratuvar testleri",
  "koagulasyon-testi": "Koagulasyon testi",
  "kanser-marker-testi": "Kanser marker testi",
  "veragene-nipt-testi": "VERAgene testi",
  "kan-tahlili": "Kan tahlili",
  "bagirsak-hastaliklari": "Bağırsak hastalıklarıyla ilgili laboratuvar testleri",
  "sperm-testi": "Sperm testi",
  "kalprotektin-testi": "Kalprotektin testi",
  "d-vitamini-testi": "D vitamini testi",
  "topuk-testi": "Topuk testi",
};

export default function BlogPost() {
  const { slug } = useParams();
  const location = useLocation();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <Layout>
        <SEO
          title="Yazı Bulunamadı"
          description="Aradığınız blog yazısı bulunamadı veya kaldırılmış olabilir."
          path={location.pathname}
          noIndex
          omitCanonical
        />
        <PageHeader
          title="Yazı Bulunamadı"
          breadcrumbs={[
            { label: "Blog", href: "/blog" },
            { label: "Yazı Bulunamadı" },
          ]}
        />

        <section className="section-padding">
          <div className="container-narrow">
            <p className="body-base mb-6">Aradığınız blog yazısı bulunamadı.</p>
            <Button variant="outline" asChild>
              <Link to="/blog">
                <ArrowLeft className="w-4 h-4" /> Tüm Yazılar
              </Link>
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  const PanelContent = post.layout ? panelContentByLayout[post.layout] : null;
  const isUrinaryPanel = post.layout === "urinary-panel";
  const usesPanelLayout = isUrinaryPanel || Boolean(PanelContent);
  const panelNameStart = usesPanelLayout ? post.title.indexOf(" (") : -1;
  const contactTopic = blogContactTopics[post.slug];
  const contactMessage = blogCtaMessages[post.slug] ?? (contactTopic
    ? `${contactTopic} hakkında bilgi almak için bizimle iletişime geçebilir veya randevu oluşturabilirsiniz.`
    : fallbackBlogCtaMessage);
  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const datePublished = toIsoDate(post.date);
  const imageUrl = post.image ? toAbsolutePublicUrl(post.image) : undefined;
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    ...(imageUrl && { image: imageUrl }),
    ...(datePublished && { datePublished }),
    ...(post.author && { author: post.author }),
    publisher: {
      "@type": "Organization",
      name: "Etik Laboratuvarı",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  return (
    <Layout mobileContactInHeader={usesPanelLayout}>
      <SEO
        title={blogSeoTitles[post.slug] ?? post.title}
        description={blogSeoDescriptions[post.slug] ?? post.excerpt}
        path={`/blog/${post.slug}`}
        ogType="article"
        image={post.image}
      />
      <BreadcrumbSchema
        items={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(blogPosting).replace(/</g, "\\u003c")}
        </script>
      </Helmet>
      <PageHeader
        compact={usesPanelLayout}
        title={panelNameStart < 0 ? post.title : post.title.slice(0, panelNameStart)}
        description={panelNameStart < 0 ? post.subtitle : post.title.slice(panelNameStart)}
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
      />

      <article className="section-padding bg-gradient-to-b from-white via-blue-50/20 to-white">
        <div className={usesPanelLayout ? "container-narrow [&>*]:mx-auto [&>*]:max-w-4xl" : "container-narrow"}>
          {!usesPanelLayout && <div className="flex flex-wrap items-center gap-4 text-sm text-gray-700 mb-8">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" /> {post.date}
            </span>

            <span className="flex items-center gap-1">
              <User className="w-4 h-4" /> {post.author}
            </span>

            <span className="px-3 py-1 bg-primary text-white rounded-full text-xs font-semibold shadow-sm">
              {post.category}
            </span>
          </div>}

          <BlogDetailCover
            src={post.image}
            title={post.title}
            category={usesPanelLayout ? undefined : post.category}
            wide={!usesPanelLayout}
          />

          {post.lead && <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 mb-10">
            <p className="text-xl text-gray-700 leading-relaxed whitespace-pre-line">{post.lead}</p>
            {post.slug === "gastropanel-testi" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/blog/ure-nefes-testi"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  C-13 Üre Nefes Testi
                </Link>
              </p>
            )}
            {post.slug === "ure-nefes-testi" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/blog/gastropanel-testi"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  GastroPanel Testi
                </Link>
              </p>
            )}
            {post.slug === "anemi" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/test-panelleri/anemi"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Anemi Paneli
                </Link>
              </p>
            )}
            {post.slug === "kolon-kanseri" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/test-panelleri/kolon-kanseri"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Kolon Kanseri Panelini İnceleyin
                </Link>
              </p>
            )}
            {post.slug === "colyak-hastaligi" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/test-panelleri/colyak"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Çölyak Panelini İnceleyin
                </Link>
              </p>
            )}
            {post.slug === "insulin-direnci" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/test-panelleri/diyabet"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Diyabet Paneli
                </Link>
              </p>
            )}
            {post.slug === "tiroid-hastaliklari" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/test-panelleri/tiroid"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Tiroid Paneli
                </Link>
              </p>
            )}
            {post.slug === "hpv" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/test-panelleri/cinsel-hastaliklar"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Cinsel Yolla Bulaşan Hastalıklar Testlerini İnceleyin
                </Link>
              </p>
            )}
            {post.slug === "check-up" && (
              <p className="mt-3 text-sm text-gray-600">
                İlgili içerik:{" "}
                <Link
                  to="/paketler"
                  className="font-medium text-teal-800 underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  Sağlık ve Check-Up Paketlerini İnceleyin
                </Link>
              </p>
            )}
          </div>}

          {isUrinaryPanel ? <UrinaryPanelArticle sections={post.sections} /> : PanelContent ? <PanelContent /> : (
          <div className={post.layout === "editorial" ? "space-y-10 md:space-y-12" : "space-y-10"}>
            {post.sections.map((section, index) => {
              const Heading = section.headingLevel === 3 ? "h3" : "h2";
              const FaqHeading = section.headingLevel === 3 ? "h4" : "h3";
              return (
              <section
                key={`${index}-${section.heading}`}
                className={post.layout === "editorial"
                  ? `bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8 ${section.headingLevel === 2 && index > 0 ? "border-t-teal-200" : ""}`
                  : "bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8"}
              >
                <div className="flex items-start gap-4 mb-5">
                  {post.layout !== "editorial" && <div className="shrink-0 w-10 h-10 rounded-2xl bg-primary/10 text-teal-800 flex items-center justify-center font-black">
                    {index + 1}
                  </div>}

                  <div>
                    <Heading className={section.headingLevel === 3 ? "text-xl md:text-2xl font-bold text-foreground" : "text-2xl md:text-3xl font-black text-foreground"}>
                      {section.heading}
                    </Heading>
                  </div>
                </div>

                {section.body && (
                  <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line mb-5">
                    {section.body}
                  </p>
                )}

                {section.blocks?.map((block, blockIndex) => {
                  if (block.type === "paragraph") {
                    return (
                      <p key={blockIndex} className="mb-5 whitespace-pre-line text-lg leading-relaxed text-gray-700">
                        {block.text}
                      </p>
                    );
                  }

                  if (block.type === "subheading") {
                    return (
                      <h3 key={blockIndex} className="mb-4 mt-7 text-xl font-bold text-foreground md:text-2xl">
                        {block.text}
                      </h3>
                    );
                  }

                  if (block.type === "bullets") {
                    if (post.layout === "editorial") {
                      return (
                        <ul key={blockIndex} className="mb-6 grid list-disc gap-x-10 gap-y-2 pl-5 text-gray-700 leading-relaxed marker:text-teal-700 sm:grid-cols-2">
                          {block.items.map((item, itemIndex) => <li key={itemIndex} className="pl-1">{item}</li>)}
                        </ul>
                      );
                    }
                    return (
                      <div key={blockIndex} className="mb-6 grid gap-3 md:grid-cols-2">
                        {block.items.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-teal-50/60 p-4">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                            <span className="leading-relaxed text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    );
                  }

                  if (block.type === "groups") {
                    return (
                      <div key={blockIndex} className="my-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                        {block.items.map((group) => (
                          <div key={group.heading} className="min-w-0 rounded-2xl bg-blue-50/50 p-5">
                            <h4 className="mb-3 text-lg font-bold text-teal-800">{group.heading}</h4>
                            {group.blocks.map((content, contentIndex) => content.type === "paragraph" ? (
                              <p key={contentIndex} className="mb-3 leading-relaxed text-gray-700">{content.text}</p>
                            ) : (
                              <ul key={contentIndex} className="mb-3 list-disc space-y-2 pl-5 leading-relaxed text-gray-700 marker:text-teal-700">
                                {content.items.map((item) => <li key={item}>{item}</li>)}
                              </ul>
                            ))}
                          </div>
                        ))}
                      </div>
                    );
                  }

                  return (
                    <div key={blockIndex} className="my-6 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
                      <table className="w-full min-w-[640px] border-collapse text-left">
                        <thead className="bg-teal-800 text-white">
                          <tr>{block.headers.map((header, headerIndex) => <th key={headerIndex} className="p-4 font-bold">{header}</th>)}</tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className={rowIndex % 2 === 0 ? "bg-blue-50/50" : "bg-white"}>
                              {row.map((cell, cellIndex) => <td key={cellIndex} className="border-t border-gray-200 p-4 text-gray-700">{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {block.caption && <p className="border-t border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">{block.caption}</p>}
                    </div>
                  );
                })}

               {section.image && section.bullets ? (

<div className="grid lg:grid-cols-[420px_1fr] gap-8 my-8">

    <div className="rounded-3xl overflow-hidden border border-gray-100 bg-white shadow-sm p-4">

        <img
            src={section.image.src}
            alt={section.image.alt}
            className="w-full object-contain"
        />

        {section.image.caption && (

            <p className="text-center text-sm text-gray-600 mt-4">

                {section.image.caption}

            </p>

        )}

    </div>

    <div className="space-y-4">

        {section.bullets.map((item) => (

            <div
                key={item}
                className="bg-gradient-to-br from-blue-50 to-teal-50/50 border border-blue-100 rounded-2xl p-5 flex gap-3 items-start shadow-sm"
            >

                <CheckCircle2
                    className="w-5 h-5 text-teal-700 shrink-0 mt-1"
                />

                <span className="text-gray-700 leading-relaxed">

                    {item}

                </span>

            </div>

        ))}

    </div>

</div>

) : (
<>
{section.image && (

<figure className="my-6 overflow-hidden rounded-3xl border border-gray-100 shadow-md bg-white">

<img
src={section.image.src}
alt={section.image.alt}
className="w-full h-72 md:h-96 object-cover"
/>

{section.image.caption && (

<figcaption className="px-5 py-3 text-sm text-gray-600 bg-gray-50">

{section.image.caption}

</figcaption>

)}

</figure>

)}

{section.bullets && (

<div className="grid md:grid-cols-2 gap-3 mt-5">

{section.bullets.map((item) => (

<div
key={item}
className="group bg-gradient-to-br from-blue-50 to-teal-50/60 border border-blue-100 rounded-2xl p-4 flex items-start gap-3 hover:shadow-md transition-all duration-300"
>

<CheckCircle2 className="w-5 h-5 text-teal-700 mt-0.5 shrink-0" />

<span className="text-gray-700 leading-relaxed">

{item}

</span>

</div>

))}

</div>

)}

</>

)}
                {section.tableRows && (
                  <div className="overflow-hidden rounded-2xl border border-gray-200 mt-6 shadow-sm">
                    {section.tableRows.map((row, rowIndex) => (
                      <div
                        key={row.label}
                        className={`grid md:grid-cols-3 gap-4 p-5 border-b last:border-b-0 ${
                          rowIndex % 2 === 0 ? "bg-blue-50/50" : "bg-white"
                        }`}
                      >
                        <div className="font-bold text-teal-800">
                          {row.label}
                        </div>
                        <div className="md:col-span-2 text-gray-700 leading-relaxed">
                          {row.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {section.faqs && (
                  <div className="space-y-4">
                    {section.faqs.map((faq) => (
                      <div key={faq.question} className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-teal-50/50 p-5">
                        <FaqHeading className="text-lg font-bold text-foreground">{faq.question}</FaqHeading>
                        <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-700">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                )}
                {section.note && (
                  <div className="mt-6 rounded-3xl bg-gradient-to-r from-primary/10 to-teal-50 border border-primary/20 p-6">
                    <p className="text-gray-700 leading-relaxed">
                      <strong className="text-teal-800">Kısaca: </strong>
                      {section.note}
                    </p>
                  </div>
                )}
              </section>
            );})}
          </div>
          )}
          {post.faqs && (
            <section className="mt-10 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
              <h2 className="text-2xl md:text-3xl font-black text-foreground mb-6">
                {post.faqTitle ?? "Sık Sorulan Sorular"}
              </h2>
              <div className="space-y-4">
                {post.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-teal-50/50 p-5"
                  >
                    <h3 className="text-lg font-bold text-foreground">
                      {faq.question}
                    </h3>
                    <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {post.relatedPosts && (
            <section className="mt-10">
              <h2 className="text-2xl md:text-3xl font-black text-foreground mb-6">
                İlgili Laboratuvar Testleri
              </h2>
              <div className="grid md:grid-cols-3 gap-5">
                {post.relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.href}
                    to={relatedPost.href}
                    className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md"
                  >
                    <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                      {relatedPost.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-700">
                      {relatedPost.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
                      Detaylı Bilgi
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
{post.document && (
  <div className="mt-10 rounded-2xl border border-teal-100 bg-white shadow-sm p-5">
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <FileText className="w-6 h-6 text-primary" />
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-teal-700">
            PDF FORMU
          </span>

          <h3 className="text-xl font-bold mt-1">
            {post.document.title}
          </h3>

          <p className="text-sm text-gray-600 mt-1">
            {post.document.description}
          </p>
        </div>
      </div>

      <div className="flex gap-2 shrink-0">
        <Button asChild size="sm">
          <a
            href={post.document.file}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Görüntüle
          </a>
        </Button>

        <Button variant="outline" asChild size="sm">
          <a href={post.document.file} download>
            <Download className="w-4 h-4 mr-2" />
            İndir
          </a>
        </Button>
      </div>
    </div>
  </div>
)}
          <BlogContact message={contactMessage} />
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Button variant="outline" asChild>
              <Link to="/blog">
                <ArrowLeft className="w-4 h-4" /> Tüm Yazılar
              </Link>
            </Button>

            <Button variant="outline">
              <Share2 className="w-4 h-4" /> Paylaş
            </Button>
          </div>
        </div>
      </article>
    </Layout>
  );
}
