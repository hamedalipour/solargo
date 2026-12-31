export default function imageLoader({ src }: { src: string }) {
  return src.startsWith("/") ? `/solargo${src}` : src;
}
