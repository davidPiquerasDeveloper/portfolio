interface AppCardProps {
  titulo: string;
  descripcion: string;
  url: string;
}

export default function AppCard({ titulo, descripcion, url }: AppCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl font-bold">{titulo}</h2>
      <p className="text-gray-600 mt-2">{descripcion}</p>
      <a href={url} className="text-blue-500 mt-3 inline-block">
        Ver app →
      </a>
    </div>
  );
}