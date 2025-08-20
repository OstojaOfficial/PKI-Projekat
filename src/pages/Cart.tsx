import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/cart/useCart";
import { useAuth } from "../context/auth/useAuth";

const Cart: React.FC = () => {
  const { cart, addToCart, removeFromCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.projection.ticketPrice * item.quantity,
    0
  );

  const handleCheckout = () => {
    navigate("/checkout");
  };

  if (cart.length === 0) {
    return (
      <div className="p-8 text-center text-gray-600 text-lg">
        Tvoja korpa je prazna.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">🛒 Moja korpa</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.projection.id + item.projectionTime}
            className="flex justify-between items-center bg-white shadow rounded-lg p-4"
          >
            <div>
              <h2 className="text-lg font-semibold">{item.projection.title}</h2>
              <p className="text-sm text-gray-500">
                {item.projection.genre} • {item.projection.duration} min
              </p>
              <p className="text-sm text-gray-600">🎬 {item.projection.director}</p>
              <p className="text-sm mt-2">
                <span className="text-gray-500 mr-1">Vreme projekcije:</span>
                <span className="font-semibold bg-gray-100 rounded px-2 py-1">
                  {new Date(item.projectionTime).toLocaleString("sr-RS")}
                </span>
              </p>
              <div className="mt-2 flex items-center gap-2">
                <label htmlFor={`qty-${item.projection.id}`} className="text-sm text-gray-500">
                  Količina:
                </label>
                <input
                  id={`qty-${item.projection.id}`}
                  type="number"
                  min={0}
                  value={item.quantity}
                  onChange={(e) => {
                    const value = Math.max(0, parseInt(e.target.value) || 0);
                    if (value === 0) {
                      removeFromCart(item.projection.id);
                    } else {
                      addToCart(item.projection, value, item.projectionTime);
                    }
                  }}
                  className="w-16 px-2 py-1 border rounded text-center"
                />
              </div>
            </div>
            <div className="text-right">
              <p className="text-blue-600 font-bold mb-2">
                RSD {(item.projection.ticketPrice * item.quantity)}
              </p>
              <button
                onClick={() => removeFromCart(item.projection.id)}
                className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              >
                Ukloni
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center border-t pt-4">
        <span className="text-xl font-bold">Ukupno:</span>
        <span className="text-xl font-bold text-blue-600">RSD {totalPrice}</span>
      </div>

      {!isAuthenticated ? (
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Potrebna je prijava za nastavak
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>Da biste nastavili sa kupovinom, potrebno je da se prijavite ili registrujete.</p>
              </div>
              <div className="mt-4 flex space-x-3">
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                >
                  Prijavi se
                </Link>
                <Link
                  to="/register"
                  className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700"
                >
                  Registruj se
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-green-800">
                Prijavljeni ste kao {user?.firstName} {user?.lastName}
              </h3>
              <p className="text-sm text-green-700 mt-1">
                Možete nastaviti sa kupovinom.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 text-right">
        {isAuthenticated ? (
          <button 
            onClick={handleCheckout}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Nastavi na plaćanje
          </button>
        ) : (
          <button 
            disabled 
            className="bg-gray-400 text-white px-6 py-2 rounded-lg cursor-not-allowed"
          >
            Nastavi na plaćanje
          </button>
        )}
      </div>
    </div>
  );
};

export default Cart;