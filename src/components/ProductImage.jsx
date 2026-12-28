export default function ProductImage({ p }) {
  const src = p.images?.[0] || p.image;
  if (!src) return p.name;
  return <img src={src} alt={p.name} className="h-full w-full object-cover object-top" />;
}