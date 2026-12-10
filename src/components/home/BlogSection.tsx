import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blogPosts";

const featuredSlugs = [
  "alerji-testleri",
  "hormon-testi",
  "cinsel-yolla-bulasan-hastaliklar",
];

export function BlogSection() {
  const featuredPosts = featuredSlugs
    .map((slug) => blogPosts.find((post) => post.slug === slug))
    .filter((post) => post !== undefined);

  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-b from-white to-blue-50/30 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-40 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 lg:mb-20">
          <div className="animate-fade-in-up">
            <p className="text-sm font-semibold text-teal-800 uppercase tracking-wider mb-4">
              BLOG
            </p>

            <h2 className="text-4xl lg:text-5xl font-black text-foreground mb-4">
              Sağlık <span className="text-teal-800">Rehberi</span>
            </h2>

            <p className="text-lg text-gray-700 max-w-xl leading-relaxed">
              Uzmanlarımızdan güncel sağlık bilgileri ve öneriler.
            </p>
          </div>

          <Button
            className="bg-primary hover:bg-teal-700 text-white font-semibold"
            variant="default"
            size="lg"
            asChild
          >
            <Link to="/blog" className="inline-flex items-center gap-2">
              Tüm Yazılar
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredPosts.map((post, index) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
              <div
                className="relative h-full overflow-hidden rounded-2xl bg-white border border-gray-100 hover:border-primary/50 transition-all duration-500 card-3d"
                style={{
                  animation: `fadeInUp 0.6s ease-out forwards`,
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  {post.image && <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover image-3d group-hover:scale-110"
                  />}

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 group-hover:to-black/40 transition-all duration-500" />

                  <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-primary to-accent text-white text-xs font-black rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {post.category}
                  </div>
                </div>

                <div className="p-6 lg:p-7">
                  <div className="flex items-center gap-3 text-xs text-gray-700 mb-5 group-hover:text-primary transition-colors duration-300">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>

                    <span className="text-gray-300">•</span>

                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {post.author}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-sm text-gray-700 line-clamp-2 mb-6 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-teal-800 font-semibold group-hover:gap-3 transition-all duration-300">
                    <span>Devamını Oku</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>

                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
