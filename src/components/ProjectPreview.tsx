export default function ProjectPreview({ image, alt }: { image: string; alt: string }) {
  return (
    <img
      src={import.meta.env.BASE_URL + "assets/" + image}
      alt={alt}
      className="h-full w-full object-cover object-top"
      loading="lazy"
    />
  );
}
