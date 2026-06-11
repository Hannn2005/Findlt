import { Link } from "react-router-dom"

function Card({ name, description, image, location, status, createdAt, _id }) {
  return (
    <Link to={`/item/${_id}`} className="block group">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-gray-200 transition-all duration-200 cursor-pointer">

     
        <div className="relative h-44 overflow-hidden bg-gray-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
      
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

         
          <div className="absolute bottom-2.5 left-3 right-3 flex justify-between items-center">
            <span className="text-[16px] font-bold text-white/80 tracking-wide">
              {createdAt.split("T")[0]}
            </span>
            <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${
              status === "lost"
                ? "bg-red-500 text-white"
                : "bg-green-500 text-white"
            }`}>
              {status === "lost" ? "Hilang" : "Ditemukan"}
            </span>
          </div>
        </div>

        {/* BODY */}
        <div className="p-3.5 flex flex-col gap-2.5">
          <h2 className="text-[15px] font-extrabold text-gray-900 truncate">{name}</h2>

          <div className="flex flex-col gap-2">
            {/* Lokasi */}
            <div className="flex items-start gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3.5 text-gray-400 flex-shrink-0 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Lokasi</p>
                <p className="text-[12px] font-semibold text-gray-600 line-clamp-1">{location}</p>
              </div>
            </div>

            {/* Deskripsi */}
            <div className="flex items-start gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3.5 text-gray-400 flex-shrink-0 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
              </svg>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Deskripsi</p>
                <p className="text-[12px] font-semibold text-gray-600 line-clamp-2">{description}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Link>
  )
}

export default Card