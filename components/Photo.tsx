type Props = {
  src?: string;
  alt: string;
  height?: number;
};

export default function Photo({ src, alt, height = 300 }: Props) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={alt}
        className="block border border-ink object-cover w-full"
        style={{ height }}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className="border border-ink stripe-fill w-full"
      style={{ height }}
    />
  );
}
