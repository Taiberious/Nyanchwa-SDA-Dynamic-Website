function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1520975922203-b4e9d3c2b3c1",
    "https://images.unsplash.com/photo-1507692049790-de58290a4334",
    "https://images.unsplash.com/photo-1529070538774-1843cb3265df",
    "https://images.unsplash.com/photo-1504052434569-70ad5836ab65",
    "https://images.unsplash.com/photo-1503437313881-503a91226402",
    "https://images.unsplash.com/photo-1515165562835-c3b8c8c1b5a0",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-gray-800">Church Gallery</h2>
          <p className="mt-4 text-gray-600">
            Moments of worship, fellowship, and service
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src={img}
                className="h-64 w-full object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Gallery;
