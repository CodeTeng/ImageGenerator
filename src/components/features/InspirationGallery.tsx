import React from 'react';

const INSPIRATIONS = [
  {
    url: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    label: "赛博朋克"
  },
  {
    url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    label: "奇幻风景"
  },
  {
    url: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    label: "水彩艺术"
  },
  {
    url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    label: "3D 渲染"
  }
];

export const InspirationGallery: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 opacity-80 hover:opacity-100 transition-opacity duration-500">
      {INSPIRATIONS.map((item, index) => (
        <div key={index} className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer">
          <img 
            src={item.url} 
            alt={item.label}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <span className="text-white font-medium text-sm">{item.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
