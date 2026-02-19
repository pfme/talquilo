import Link from 'next/link'

interface PropertyProps {
  property: any;
}

export default function PropertyCard({ property }: PropertyProps) {
  const defaultImage = "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80";
  const image = property.fotos && property.fotos.length > 0 ? property.fotos[0] : defaultImage;

  return (
    <Link href={`/propiedad/${property.id}`} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col">
      <div className="relative h-56 w-full">
        <img src={image} alt={property.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-[#E84265]">
          {property.tipo}
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-800 text-lg mb-1 line-clamp-1">{property.titulo}</h3>
        <p className="text-gray-400 text-xs flex items-center gap-1 mb-4">
          📍 {property.ciudad}
        </p>
        <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
          <div>
            <span className="text-xl font-black text-[#E84265]">Bs {property.precio_noche || property.precio_hora}</span>
            <span className="text-[10px] text-gray-400 font-bold uppercase ml-1">/{property.precio_noche ? 'noche' : 'hora'}</span>
          </div>
          <div className="text-xs font-bold text-amber-500">★ 4.8</div>
        </div>
      </div>
    </Link>
  )
}
