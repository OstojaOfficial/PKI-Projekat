import React, { useState, useEffect } from "react";
import { useAuth } from "../context/auth/useAuth";
import { useCart } from "../context/cart/useCart";
import { getProjectionById } from "../api/projections";

const UserProfile: React.FC = () => {
  const { user, logout, getUserPurchases, cancelReservation } = useAuth();
  const { cart } = useCart();
  const [movieNames, setMovieNames] = useState<Record<string, string>>({});

  const handleLogout = () => {
    logout();
  };

  const handleCancelReservation = (projectionId: string, projectionTime: string) => {
    if (!user) return;
    
    if (window.confirm("Da li ste sigurni da želite da otkažete ovu rezervaciju?")) {
      cancelReservation(user.id, projectionId, projectionTime);
    }
  };

  useEffect(() => {
    const loadMovieNames = async () => {
      const userPurchases = getUserPurchases(user?.id || "");
      const uniqueIds = [...new Set(userPurchases.map(p => p.projectionId))];
      
      const names: Record<string, string> = {};
      for (const id of uniqueIds) {
        try {
          const movie = await getProjectionById(id);
          if (movie) {
            names[id] = movie.title;
          }
        } catch (error) {
          names[id] = `Film ${id}`;
        }
      }
      setMovieNames(names);
    };

    if (user) {
      loadMovieNames();
    }
  }, [user, getUserPurchases]);

  const userPurchases = user ? getUserPurchases(user.id) : [];
  const watchedMovies = userPurchases.filter(p => p.status === 'odgledano');
  const reservedMovies = userPurchases.filter(p => p.status === 'rezervisano');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Niste prijavljeni
          </h1>
          <p className="text-gray-600">
            Molimo prijavite se da vidite svoj profil.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            👤 Moj profil
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Ime
                </label>
                <p className="mt-1 text-lg text-gray-900">{user.firstName}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Prezime
                </label>
                <p className="mt-1 text-lg text-gray-900">{user.lastName}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email adresa
                </label>
                <p className="mt-1 text-lg text-gray-900">{user.email}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Broj telefona
                </label>
                <p className="mt-1 text-lg text-gray-900">{user.phone}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-blue-900 mb-2">
                  🎬 Aktivnosti
                </h3>
                <div className="space-y-2">
                  <p className="text-sm text-blue-800">
                    <span className="font-medium">Filmovi u korpi:</span> {cart.length}
                  </p>
                  <p className="text-sm text-blue-800">
                    <span className="font-medium">Ukupno karata:</span>{" "}
                    {cart.reduce((acc, item) => acc + item.quantity, 0)}
                  </p>
                  <p className="text-sm text-blue-800">
                    <span className="font-medium">Rezervisani filmovi:</span> {reservedMovies.length}
                  </p>
                  <p className="text-sm text-blue-800">
                    <span className="font-medium">Odgledani filmovi:</span> {watchedMovies.length}
                  </p>
                </div>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-green-900 mb-2">
                  ✅ Status
                </h3>
                <p className="text-sm text-green-800">
                  Vaš račun je aktivan i možete koristiti sve funkcionalnosti.
                </p>
              </div>
            </div>
          </div>
          
          {userPurchases.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">🎫 Moje rezervacije</h2>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-3">
                  {userPurchases.map((purchase) => (
                    <div key={`${purchase.projectionId}-${purchase.projectionTime}`} className="flex justify-between items-center p-3 bg-white rounded-lg border">
                      <div>
                        <p className="font-medium text-gray-900">{movieNames[purchase.projectionId]}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(purchase.projectionTime).toLocaleDateString("sr-Latn-RS")} u{" "}
                          {new Date(purchase.projectionTime).toLocaleTimeString("sr-Latn-RS", {
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </p>
                        <p className="text-sm text-gray-500">Količina: {purchase.quantity}</p>
                      </div>
                      <div className="text-right flex flex-col items-end space-y-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          purchase.status === 'odgledano' ? 'bg-green-100 text-green-800' :
                          purchase.status === 'rezervisano' ? 'bg-blue-100 text-blue-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {purchase.status === 'odgledano' ? 'Odgledano' :
                           purchase.status === 'rezervisano' ? 'Rezervisano' : 'Otkazano'}
                        </span>
                        <p className="text-xs text-gray-500">
                          {new Date(purchase.purchaseDate).toLocaleDateString("sr-Latn-RS")}
                        </p>
                        
                        {purchase.status === 'rezervisano' && (
                          <button
                            onClick={() => handleCancelReservation(purchase.projectionId, purchase.projectionTime)}
                            className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition"
                          >
                            Otkaži
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Odjavi se
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
