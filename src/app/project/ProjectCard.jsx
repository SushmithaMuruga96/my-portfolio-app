import Image from "next/image";

export default function ProjectCard({ title, description, images }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 my-4">
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="text-gray-600 mt-2">{description}</p>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {images.map((img, idx) => (
          <Image
            key={idx}
            src={img}
            alt={`${title} screenshot ${idx + 1}`}
            width={300}
            height={200}
            className="rounded-lg shadow-sm"
          />
        ))}
      </div>
    </div>
  );
}
