import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth/useAuth";
import { useCart } from "../context/cart/useCart";

const Checkout: React.FC = () => {
  const { user, addUserReservation } = useAuth();
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.projection.ticketPrice * item.quantity,
    0
  );

  const totalTickets = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    cart.forEach(item => {
      addUserReservation({
        userId: user!.id,
        projectionId: item.projection.id,
        projectionTime: item.projectionTime,
        quantity: item.quantity,
        status: 'rezervisano'
      });
    });
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert("Uspešna rezervacija! Vaše karte su rezervisane.");
    
    clearCart();
    navigate("/");
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Vaša korpa je prazna
          </h1>
          <p className="text-gray-600 mb-4">
            Dodajte filmove u korpu pre nastavka sa kupovinom.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Pregledaj filmove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">💳 Finalizacija kupovine</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">📋 Pregled porudžbine</h2>
          
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.projection.id + item.projectionTime} className="border-b pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-medium">{item.projection.title}</h3>
                    <p className="text-sm text-gray-600">
                      {new Date(item.projectionTime).toLocaleString("sr-RS")}
                    </p>
                    <p className="text-sm text-gray-500">
                      {item.projection.genre} • {item.projection.duration} min
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">RSD {item.projection.ticketPrice}</p>
                    <p className="text-sm text-gray-600">x{item.quantity}</p>
                    <p className="font-semibold text-blue-600">
                      RSD {item.projection.ticketPrice * item.quantity}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between items-center text-lg font-semibold">
              <span>Ukupno ({totalTickets} karata):</span>
              <span className="text-blue-600">RSD {totalPrice}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">👤 Informacije o kupcu</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700">Ime i prezime</label>
                <p className="text-lg">{user?.firstName} {user?.lastName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <p className="text-lg">{user?.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Broj telefona</label>
                <p className="text-lg">{user?.phone}</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">💳 Način plaćanja</h2>
            <div className="space-y-3">
              <div className="flex items-center">
                <input
                  type="radio"
                  id="card"
                  name="payment"
                  value="card"
                  defaultChecked
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <label htmlFor="card" className="ml-3 block text-sm font-medium text-gray-700">
                  Kreditna kartica
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="cash"
                  name="payment"
                  value="cash"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <label htmlFor="cash" className="ml-3 block text-sm font-medium text-gray-700">
                  Plaćanje na licu mesta
                </label>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
              />
              <label htmlFor="terms" className="ml-3 text-sm text-gray-700">
                Prihvatam{" "}
                <a href="#" className="text-blue-600 hover:text-blue-500">
                  uslove korišćenja
                </a>{" "}
                i{" "}
                <a href="#" className="text-blue-600 hover:text-blue-500">
                  politiku privatnosti
                </a>
              </label>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={isProcessing}
            className="w-full bg-green-600 text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {isProcessing ? "Obrađujem..." : `Potvrdi kupovinu - RSD ${totalPrice}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
