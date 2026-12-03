import type { CSSProperties } from "react";

function hostOf(url?: string) {
  if (!url) return "";
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function BrowserFrame({
  src,
  alt,
  url,
  className = "",
  eager = false,
  style,
}: {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
}) {
  return (
    <figure className={`browser ${className}`} style={style}>
      <div className="browser__bar" aria-hidden="true">
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">{hostOf(url)}</span>
        <span className="w-[42px]" />
      </div>
      <img
        src={src}
        alt={alt}
        width={1280}
        height={800}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="aspect-[16/10] w-full object-cover object-top"
      />
    </figure>
  );
}

export function PhoneFrame({
  src,
  alt,
  className = "",
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <figure className={`phone ${className}`} style={style}>
      <div className="phone__screen">
        <img
          src={src}
          alt={alt}
          width={540}
          height={1169}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </figure>
  );
}
