type BlogCoverImageProps = {
  src?: string;
  alt: string;
  className: string;
};

export function BlogCoverImage({ src, alt, className }: BlogCoverImageProps) {
  if (!src) return null;

  return (
    <img
      key={src}
      src={src}
      alt={alt}
      className={className}
      onError={(event) => { event.currentTarget.hidden = true; }}
    />
  );
}

type BlogDetailCoverProps = {
  src?: string;
  title: string;
  category?: string;
};

export function BlogDetailCover({ src, title, category, wide = false }: BlogDetailCoverProps & { wide?: boolean }) {
  return (
    <figure className={`group relative mx-auto mb-8 aspect-video w-full ${wide ? "max-w-none" : "max-w-4xl"} overflow-hidden rounded-3xl border border-gray-100 bg-slate-100 shadow-sm sm:mb-10`}>
      <BlogCoverImage src={src} alt={title} className="absolute inset-0 h-full w-full object-cover" />
      {src && category && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent group-has-[img[hidden]]:hidden" />
          <figcaption className="absolute inset-x-4 bottom-4 text-white group-has-[img[hidden]]:hidden sm:inset-x-6">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider sm:text-sm">{category}</p>
            <div className="text-lg font-black leading-tight sm:text-2xl">{title}</div>
          </figcaption>
        </>
      )}
    </figure>
  );
}
