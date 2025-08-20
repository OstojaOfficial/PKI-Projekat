import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth/useAuth";
import { useCart } from "../context/cart/useCart";
import { getProjectionById } from "../api/projections";
import type { Projection, Review } from "../types/projection";

const ProjectionDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated, hasUserWatchedProjection, markAsWatched, getUserPurchases, cancelReservation } = useAuth();
  const { addToCart } = useCart();
  
  const [projection, setProjection] = useState<Projection | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: ""
  });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasUserReserved = () => {
    if (!user || !projection) return false;
    const userPurchases = getUserPurchases(user.id);
    return userPurchases.some(purchase => 
      purchase.projectionId === projection.id && 
      purchase.status === 'rezervisano'
    );
  };

  const handleMarkAsWatched = () => {
    if (!user || !projection) return;
    
    const userPurchases = getUserPurchases(user.id);
    const purchase = userPurchases.find(p => 
      p.projectionId === projection.id && 
      p.status === 'rezervisano'
    );
    
    if (purchase) {
      markAsWatched(user.id, projection.id, purchase.projectionTime);
      alert("Film je označen kao odgledan! Sada možete napisati recenziju.");
    } else {
      alert("Nema aktivne rezervacije za ovaj film.");
    }
  };

  const handleCancelReservation = () => {
    if (!user || !projection) return;
    
    const userPurchases = getUserPurchases(user.id);
    const purchase = userPurchases.find(p => 
      p.projectionId === projection.id && 
      p.status === 'rezervisano'
    );
    
    if (purchase) {
      if (window.confirm("Da li ste sigurni da želite da otkažete ovu rezervaciju?")) {
        cancelReservation(user.id, projection.id, purchase.projectionTime);
        alert("Rezervacija je uspešno otkazana.");
      }
    } else {
      alert("Nema aktivne rezervacije za ovaj film.");
    }
  };

  const hasActiveReservation = () => {
    if (!user || !projection) return false;
    const userPurchases = getUserPurchases(user.id);
    return userPurchases.some(purchase => 
      purchase.projectionId === projection.id && 
      purchase.status === 'rezervisano'
    );
  };

  useEffect(() => {
    if (id) {
      const loadProjection = async () => {
        try {
          const data = await getProjectionById(id);
          if (data) {
            setProjection(data);
            if (data.projectionTimes.length > 0) {
              setSelectedTime(data.projectionTimes[0]);
            }
          } else {
            setError("Film nije pronađen");
          }
        } catch (err) {
          setError("Greška prilikom učitavanja filma");
          console.log(err);
        } finally {
          setIsLoading(false);
        }
      };

      loadProjection();
    }
  }, [id]);

  const handleAddToCart = () => {
    if (!projection || !selectedTime) return;
    addToCart(projection, quantity, selectedTime);
    navigate("/cart");
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projection || !user) return;

    setIsSubmittingReview(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const review: Review = {
      id: Date.now().toString(),
      userName: `${user.firstName} ${user.lastName}`,
      rating: newReview.rating,
      comment: newReview.comment,
      createdAt: new Date().toISOString(),
      projectionId: projection.id
    };

    setProjection(prev => prev ? {
      ...prev,
      reviews: [review, ...prev.reviews]
    } : null);

    setNewReview({ rating: 5, comment: "" });
    setShowReviewForm(false);
    setIsSubmittingReview(false);
  };

  const canReview = () => {
    if (!user || !projection) return false;
    return hasUserWatchedProjection(user.id, projection.id);
  };

  const hasUserReviewed = () => {
    if (!user || !projection) return false;
    return projection.reviews.some(review => review.userName === `${user.firstName} ${user.lastName}`);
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Učitavanje filma...</p>
        </div>
      </div>
    );
  }

  if (error || !projection) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {error || "Film nije pronađen"}
          </h1>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Nazad na početnu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate("/")}
          className="mb-6 flex items-center text-blue-600 hover:text-blue-800"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Nazad na filmove
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex flex-col md:flex-row gap-6">
                {projection.posterUrl && (
                  <img
                    src={projection.posterUrl}
                    alt={projection.title}
                    className="w-48 h-72 object-cover rounded-lg shadow-md"
                  />
                )}
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{projection.title}</h1>
                  <p className="text-gray-600 mb-4">{projection.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Žanr:</span>
                      <p className="text-gray-600">{projection.genre}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Trajanje:</span>
                      <p className="text-gray-600">{projection.duration} min</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Režiser:</span>
                      <p className="text-gray-600">{projection.director}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Datum izlaska:</span>
                      <p className="text-gray-600">{formatDate(projection.releaseDate)}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <span className="font-medium text-gray-700">Glumci:</span>
                    <p className="text-gray-600">{projection.actors.join(", ")}</p>
                  </div>
                </div>
              </div>
            </div>

            {projection.trailerUrl && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-4">🎬 Trailer</h2>
                <div className="aspect-w-16 aspect-h-9">
                  <iframe
                    src={projection.trailerUrl}
                    title={`${projection.title} - Trailer`}
                    className="w-full h-96 rounded-lg"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">⭐ Recenzije ({projection.reviews.length})</h2>
                {canReview() && !hasUserReviewed() && (
                  <button
                    onClick={() => setShowReviewForm(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Napiši recenziju
                  </button>
                )}
              </div>

              {!canReview() && isAuthenticated && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">
                        Možete oceniti film tek nakon što ga odgledate
                      </h3>
                      <p className="text-sm text-yellow-700 mt-1">
                        Da biste napisali recenziju, potrebno je da ste rezervisali i odgledali ovaj film.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {user && hasUserReserved() && (
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">
                        Imate aktivnu rezervaciju za ovaj film
                      </h3>
                      <p className="text-sm text-blue-700 mt-1">
                        Možete označiti film kao odgledan ili otkazati rezervaciju ako je potrebno.
                      </p>
                      <p className="text-xs text-green-600 mt-2">
                        ✅ Dugmad su dostupna u desnoj koloni
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {!isAuthenticated && (
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">
                        Prijavite se da ocenite film
                      </h3>
                      <p className="text-sm text-blue-700 mt-1">
                        Samo prijavljeni korisnici mogu da ocenjuju filmove koje su odgledali.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {showReviewForm && canReview() && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-medium text-blue-900 mb-3">Napiši svoju recenziju</h3>
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-blue-900 mb-1">
                        Ocena
                      </label>
                      <div className="flex space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                            className={`text-2xl ${
                              star <= newReview.rating ? "text-yellow-400" : "text-gray-300"
                            }`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blue-900 mb-1">
                        Komentar
                      </label>
                      <textarea
                        value={newReview.comment}
                        onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                        required
                        rows={3}
                        className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Podelite svoje mišljenje o filmu..."
                      />
                    </div>
                    <div className="flex space-x-3">
                      <button
                        type="submit"
                        disabled={isSubmittingReview}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                      >
                        {isSubmittingReview ? "Slanje..." : "Objavi recenziju"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                      >
                        Otkaži
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="space-y-4">
                {projection.reviews.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Još uvek nema recenzija za ovaj film.
                  </p>
                ) : (
                  projection.reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{review.userName}</h4>
                          <div className="flex items-center space-x-2">
                            <div className="flex text-yellow-400">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <span key={star} className={star <= review.rating ? "text-yellow-400" : "text-gray-300"}>
                                  ★
                                </span>
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">({review.rating}/5)</span>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {formatDate(review.createdAt)}
                        </span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h2 className="text-xl font-semibold mb-4">🎫 Rezerviši kartu</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vreme projekcije
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {projection.projectionTimes.map((time) => (
                      <option key={time} value={time}>
                        {formatDate(time)} u {formatTime(time)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Broj karata
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-medium">Ukupno:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      RSD {projection.ticketPrice * quantity}
                    </span>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    disabled={!selectedTime}
                    className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Dodaj u korpu
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-3">📊 Informacije o filmu</h3>
              <div className="space-y-2">
                {user && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vaš status:</span>
                    <span className={`font-medium ${
                      hasUserWatchedProjection(user.id, projection.id) ? 'text-green-600' : 
                      hasActiveReservation() ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {hasUserWatchedProjection(user.id, projection.id) ? 'Odgledano' : 
                       hasActiveReservation() ? 'Rezervisano' : 'Nije rezervisano'}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Broj recenzija:</span>
                  <span className="font-medium">{projection.reviews.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Prosečna ocena:</span>
                  <span className="font-medium">
                    {projection.reviews.length > 0 
                      ? (projection.reviews.reduce((acc, r) => acc + r.rating, 0) / projection.reviews.length).toFixed(1)
                      : 'N/A'
                    }
                  </span>
                </div>
                
                {user && hasUserReserved() && !hasUserWatchedProjection(user.id, projection.id) && (
                  <div className="pt-3 border-t border-gray-200 space-y-2">
                    <button
                      onClick={handleMarkAsWatched}
                      className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition text-sm font-medium"
                    >
                      ✅ Označi kao odgledano
                    </button>
                    <p className="text-xs text-gray-500 text-center">
                      Kliknite nakon što odgledate film
                    </p>
                    
                    <button
                      onClick={handleCancelReservation}
                      className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition text-sm font-medium"
                    >
                      ❌ Otkaži rezervaciju
                    </button>
                    <p className="text-xs text-gray-500 text-center">
                      Otkažite rezervaciju ako ne možete da odgledate film
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectionDetails;
