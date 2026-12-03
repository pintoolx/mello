import Image, { type StaticImageData } from "next/image";

export function DocumentDiagram({
  image,
  source,
  title,
  alt,
  caption,
}: {
  image: StaticImageData;
  source: string;
  title: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="doc-diagram">
      <a
        className="doc-diagram-preview"
        href={source}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`開啟${title}原圖（新分頁）`}
      >
        <Image src={image} alt={alt} sizes="(max-width: 700px) 100vw, 684px" />
      </a>
      <figcaption>
        <span>{caption}</span>
        <a href={source} target="_blank" rel="noopener noreferrer">
          開啟原圖 ↗<span className="sr-only">（新分頁）</span>
        </a>
      </figcaption>
    </figure>
  );
}
