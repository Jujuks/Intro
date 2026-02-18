export default function Home() {
  return (
    // Contenedor principal para centrar la card en la pantalla
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      
      {/* Card: Contenedor con bordes redondeados y sombra */}
      <div className="max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl">
        
        {/* Imagen de la card con la URL proporcionada */}
        <img
          className="h-48 w-full object-cover"
          src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
          alt="Red Heaven Landscape"
        />
        
        {/* Contenedor de contenido con padding */}
        <div className="p-6">
          <h2 className="mb-2 text-xl font-bold text-gray-900">Red Heaven</h2>
          
          <p className="text-sm leading-relaxed text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Voluptatibus quia, nulla! 
            Maiores et perferendis eaque, exercitationem praesentium nihil.
          </p>
          
          {/* Contenedor de etiquetas utilizando Flexbox */}
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#ff5a5f] px-3 py-1 text-[10px] font-bold text-white uppercase">
              #tailwind
            </span>
            <span className="rounded-full bg-[#ff5a5f] px-3 py-1 text-[10px] font-bold text-white uppercase">
              #frontendeverything
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}