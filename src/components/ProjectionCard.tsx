import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { Projection } from "../types/projection";
import { useCart } from "../context/cart/useCart";

const ProjectionCard = ({ projection }: { projection: Projection }) => {
  const { addToCart, removeFromCart, getQuantity } = useCart();
  const [selectedTime, setSelectedTime] = useState(projection.projectionTimes[0]);
  const quantityInCart = getQuantity(projection.id);
  const [showInput, setShowInput] = useState(quantityInCart > 0);
  const [quantity, setQuantity] = useState(quantityInCart || 1);

  useEffect(() => {
    setShowInput(quantityInCart > 0);
    setQuantity(quantityInCart > 0 ? quantityInCart : 1);
  }, [quantityInCart, selectedTime]);

  const handleReserve = () => {
    addToCart(projection, quantity, selectedTime);
    setShowInput(true);
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(0, parseInt(e.target.value) || 0);
    setQuantity(value);

    if (value === 0) {
      removeFromCart(projection.id);
      setShowInput(false);
      setQuantity(1);
    } else {
      addToCart(projection, value, selectedTime);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("sr-Latn-RS", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString("sr-Latn-RS", {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="flex flex-col bg-white shadow-md rounded-xl overflow-hidden transition hover:shadow-lg h-full">
      {projection.posterUrl && (
        <div className="relative h-64 overflow-hidden">
          <img
            src={projection.posterUrl}
            alt={projection.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
            RSD {projection.ticketPrice}
          </div>
        </div>
      )}

      <div className="p-4 flex-1 flex flex-col">
        <Link 
          to={`/projection/${projection.id}`}
          className="group hover:text-blue-600 transition-colors"
        >
          <h2 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 mb-2">
            {projection.title}
          </h2>
        </Link>
        
        <p className="text-sm text-gray-500 mb-2">{projection.genre} • {projection.duration} min</p>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{projection.description}</p>
        <p className="text-sm text-gray-700 mb-2">🎬 {projection.director}</p>
        <p className="text-sm text-gray-700 mb-3 truncate">
          🧑‍🎤 {projection.actors.join(", ")}
        </p>

        {projection.reviews && projection.reviews.length > 0 && (
          <div className="mb-3 flex items-center gap-2">
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={
                  star <= (projection.reviews.reduce((acc, r) => acc + r.rating, 0) / projection.reviews.length) 
                    ? "text-yellow-400" : "text-gray-300"
                }>
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-gray-600">
              ({projection.reviews.length} recenzija)
            </span>
          </div>
        )}

        {!showInput ? (
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Vreme projekcije:</label>
            <select
              className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
              value={selectedTime}
              onChange={e => setSelectedTime(e.target.value)}
            >
              {projection.projectionTimes.map(time => (
                <option key={time} value={time}>
                  {formatDate(time)} u {formatTime(time)}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Vreme projekcije:</label>
            <span className="text-sm text-gray-900 font-semibold px-2 py-1 bg-gray-100 rounded block">
              {formatDate(selectedTime)} u {formatTime(selectedTime)}
            </span>
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 transition-all duration-300">
          {showInput ? (
            <>
              <input
                type="number"
                min={0}
                value={quantity}
                onChange={handleQuantityChange}
                className="w-16 px-2 py-1 border rounded text-center text-sm"
              />
              <span className="text-sm text-gray-500">rezervisano</span>
            </>
          ) : (
            <button
              onClick={handleReserve}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium"
            >
              Rezervisi
            </button>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100">
          <Link
            to={`/projection/${projection.id}`}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium block text-center"
          >
            Pogledaj detalje →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectionCard;