import AppCard from "@/components/AppCard";
export default function Home(){
  return(
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Mi Portfolio</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <AppCard
          titulo="Game Rating Tracker"
          descripcion="Lleva el registro de tus juegos favoritos y sus puntuaciones."
          url="/apps/game-tracker"
        />
        <AppCard
          titulo="Próxima App"
          descripcion="Aquí irá otra herramienta en el futuro."
          url="/apps/otra-app"
        />
      </div>
    </main>
  );
}