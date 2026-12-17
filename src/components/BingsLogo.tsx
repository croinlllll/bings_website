export default function BingsLogo({ width, className, alt = 'Bings' }: {
  width: number;
  className?: string;
  alt?: string;
}) {
  return (
    <img className={className} src="/brand/bings.svg" width={width} height={Math.round(width * 150 / 294)} alt={alt} />
  );
}
