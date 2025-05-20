function ReviewCard({ image, text, name, title }) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 max-w-md mx-auto text-center space-y-4">
      <img src={image} alt={name} className="w-24 h-24 rounded-full mx-auto object-cover" />
      <p className="text-gray-700 text-base">{text}</p>
      <div>
        <p className="font-bold text-black">{name}</p>
        <p className="text-sm text-gray-500">{title}</p>
      </div>
    </div>
  );
}

export default ReviewCard;