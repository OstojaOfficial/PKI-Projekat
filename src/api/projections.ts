import type { Projection } from "../types/projection";

// Mock data
const mockProjections: Projection[] = [
  {
    id: "1",
    title: "Inception",
    description: "Dom Cobb je stručnjak za krađu - najbolji u opasnoj umetnosti ekstrakcije: krade dragocenih tajni iz dubina podsvesnog uma dok sanjamo. Cobb je međunarodno tražen kriminalac, ali i pruža šansu za iskupljenje. Umesto savršenog kriminala, Cobb i njegov tim specijalista treba da izvrše obrnutu operaciju: umesto da ukradu ideju, treba da je ubace. Ako uspeju, to bi mogao biti savršen zločin. Ali nijedan detalj ili plan ne može da spreči opasnost koja preti svakom koraku.",
    genre: "Sci-Fi",
    duration: 148,
    director: "Christopher Nolan",
    actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page", "Tom Hardy"],
    releaseDate: "2010-07-16",
    projectionTimes: ["2025-01-15T18:00:00", "2025-01-15T21:00:00", "2025-01-16T18:00:00"],
    ticketPrice: 450,
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
    posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    reviews: [
      {
        id: "1",
        userName: "Marko",
        rating: 5,
        comment: "Odličan film! Vizuelno impresivan sa kompleksnom pričom koja te drži u naponu do kraja.",
        createdAt: "2025-01-10T10:00:00",
        projectionId: "1"
      },
      {
        id: "2",
        userName: "Ana",
        rating: 4,
        comment: "Vrlo dobar film, posebno efekti i gluma. Priča je malo komplikovana ali vredi gledanja.",
        createdAt: "2025-01-09T15:30:00",
        projectionId: "1"
      }
    ]
  },
  {
    id: "2",
    title: "The Grand Budapest Hotel",
    description: "Avanture Gustava H-a, legendarnog koncijerža u poznatom hotelu. Film prati njegove komične i avanturističke dogodovštine u luksuznom hotelu koji je dom brojnim ekscentričnim likovima. Wes Andersonov jedinstveni stil donosi nam šarmantnu priču o prijateljstvu, ljubavi i avanturističkom duhu.",
    genre: "Komedija",
    duration: 99,
    director: "Wes Anderson",
    actors: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan", "Adrien Brody"],
    releaseDate: "2014-03-28",
    projectionTimes: ["2025-01-20T17:00:00", "2025-01-22T20:00:00", "2025-01-23T19:00:00"],
    ticketPrice: 380,
    trailerUrl: "https://www.youtube.com/embed/1Fg5iWmQjwk",
    posterUrl: "https://m.media-amazon.com/images/I/713kiC-8JhL.jpg",
    reviews: [
      {
        id: "3",
        userName: "Petar",
        rating: 5,
        comment: "Prelep film sa odličnom glumom i jedinstvenim vizuelnim stilom. Wes Anderson je genije!",
        createdAt: "2025-01-08T14:20:00",
        projectionId: "2"
      }
    ]
  },
  {
    id: "3",
    title: "Interstellar",
    description: "Tim istraživača putuje kroz crvotočinu u svemiru u potrazi za novim domom za čovečanstvo. U ovom epskom naučno-fantastičnom filmu, bivši pilot NASA-e Cooper (Matthew McConaughey) prima misiju da vodi tim kroz svemir u potrazi za planetom koji bi mogao biti dom za ljude. Film istražuje teme ljubavi, žrtve i beskonačnosti svemira.",
    genre: "Sci-Fi",
    duration: 169,
    director: "Christopher Nolan",
    actors: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Mackenzie Foy"],
    releaseDate: "2014-11-07",
    projectionTimes: ["2025-01-19T20:00:00", "2025-01-23T21:30:00", "2025-01-24T20:00:00"],
    ticketPrice: 520,
    trailerUrl: "https://www.youtube.com/embed/2LqzF5WauAw",
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    reviews: []
  },
  {
    id: "4",
    title: "Forrest Gump",
    description: "Forrest Gump (Tom Hanks) je jednostavan čovek sa niskim IQ-om koji je svedok i učesnik u nekim od najvažnijih događaja američke istorije 20. veka. Od fudbalskog tima na univerzitetu, preko Vijetnamskog rata, do ping-pong turnira u Kini, Forrestova priča je puna srca, humora i duboke mudrosti. Film istražuje teme ljubavi, prijateljstva, sudbine i američkog sna.",
    genre: "Drama",
    duration: 142,
    director: "Robert Zemeckis",
    actors: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"],
    releaseDate: "1994-07-06",
    projectionTimes: ["2025-01-21T18:30:00", "2025-01-22T20:30:00", "2025-01-25T19:00:00"],
    ticketPrice: 420,
    trailerUrl: "https://www.youtube.com/embed/bLvqoHBptjg",
    posterUrl: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
    reviews: [
      {
        id: "4",
        userName: "Marija",
        rating: 5,
        comment: "Prelep film o životu i ljubavi! Tom Hanks je savršen kao Forrest Gump.",
        createdAt: "2025-01-07T16:45:00",
        projectionId: "4"
      }
    ]
  },
  {
    id: "5",
    title: "The Matrix",
    description: "Računarski haker saznaje o pravoj prirodi stvarnosti i svojoj ulozi u ratu protiv moćnih mašina koje su zavladale svetom. Neo (Keanu Reeves) otkriva da je svet koji poznaje samo simulacija, a on je možda jedini koji može da ga spasi. Film revolucionisao akcione filmove i vizuelne efekte.",
    genre: "Akcija",
    duration: 136,
    director: "The Wachowskis",
    actors: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
    releaseDate: "1999-03-31",
    projectionTimes: ["2025-01-18T20:00:00", "2025-01-19T23:00:00", "2025-01-26T21:00:00"],
    ticketPrice: 350,
    trailerUrl: "https://www.youtube.com/embed/m8e-FF8MsqU",
    posterUrl: "https://posteraj.rs/cdn/shop/products/FISMAT0009-Matrix_poster_za_film.jpg?v=1616768230",
    reviews: [
      {
        id: "5",
        userName: "Nikola",
        rating: 5,
        comment: "Kultni film koji je promenio industriju! Akcija, efekti i priča su i danas impresivni.",
        createdAt: "2025-01-06T12:15:00",
        projectionId: "5"
      },
      {
        id: "6",
        userName: "Jovana",
        rating: 4,
        comment: "Odličan film za svoje vreme. Efekti su revolucionarni, a priča je zanimljiva.",
        createdAt: "2025-01-05T18:30:00",
        projectionId: "5"
      }
    ]
  },
  {
    id: "6",
    title: "La La Land",
    description: "Mia (Emma Stone) je ambiciozna glumica koja sanja o Hollywoodu, a Sebastian (Ryan Gosling) je jazz muzičar koji želi da otvori svoj klub. Kada se njihovi putevi ukrste u Los Angelesu, zaljubljuju se i počinju da sanjaju zajedno. Film istražuje teme ljubavi, umetnosti i žrtava koje treba napraviti za svoje snove.",
    genre: "Muzički",
    duration: 128,
    director: "Damien Chazelle",
    actors: ["Ryan Gosling", "Emma Stone", "John Legend", "Rosemarie DeWitt"],
    releaseDate: "2016-12-09",
    projectionTimes: ["2025-01-27T19:30:00", "2025-01-28T20:00:00", "2025-01-29T18:00:00"],
    ticketPrice: 480,
    trailerUrl: "https://www.youtube.com/embed/0pdqf4P9MB8",
    posterUrl: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    reviews: [
      {
        id: "7",
        userName: "Sofija",
        rating: 5,
        comment: "Prelep muzički film sa odličnom glumom i nezaboravnim pesmama. Prava ljubavna priča!",
        createdAt: "2025-01-04T14:20:00",
        projectionId: "6"
      }
    ]
  },
  {
    id: "7",
    title: "The Dark Knight",
    description: "Batman (Christian Bale) se suočava sa svojim najvećim izazovom - Jokerom (Heath Ledger), psihopatskim kriminalcem koji želi da uništi Gotham City. Film istražuje teme pravde, žrtve i cene koju treba platiti za zaštitu građana. Joker postavlja Batmanu moralne dileme koje testiraju njegove granice.",
    genre: "Akcija",
    duration: 152,
    director: "Christopher Nolan",
    actors: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Maggie Gyllenhaal"],
    releaseDate: "2008-07-18",
    projectionTimes: ["2025-01-30T20:00:00", "2025-02-01T21:00:00", "2025-02-02T19:00:00"],
    ticketPrice: 400,
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    reviews: [
      {
        id: "8",
        userName: "Stefan",
        rating: 5,
        comment: "Najbolji Batman film ikada! Heath Ledger kao Joker je apsolutno genijalan.",
        createdAt: "2025-01-03T16:30:00",
        projectionId: "7"
      },
      {
        id: "9",
        userName: "Elena",
        rating: 5,
        comment: "Remek-delo! Akcija, gluma i priča su savršeno uravnoteženi.",
        createdAt: "2025-01-02T20:15:00",
        projectionId: "7"
      }
    ]
  },
  {
    id: "8",
    title: "Spirited Away",
    description: "Chihiro, 10-godišnja devojčica, ulazi u svet duhova kada se njena porodica seli u novi grad. U ovom čarobnom svetu, ona mora da pronađe način da spasi svoje roditelje i vrati se kući. Film je pun magičnih stvorenja, prelepih vizuelnih efekata i duboke simbolike o rastu i sazrevanju.",
    genre: "Anime",
    duration: 125,
    director: "Hayao Miyazaki",
    actors: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki", "Takeshi Naito"],
    releaseDate: "2001-07-20",
    projectionTimes: ["2025-02-03T17:00:00", "2025-02-04T18:30:00", "2025-02-05T16:00:00"],
    ticketPrice: 360,
    trailerUrl: "https://www.youtube.com/embed/ByXuk9QqQkk",
    posterUrl: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    reviews: [
      {
        id: "10",
        userName: "Mina",
        rating: 5,
        comment: "Čaroban anime film koji te odvodi u potpuno novi svet. Vizuelno remek-delo!",
        createdAt: "2025-01-01T12:00:00",
        projectionId: "8"
      }
    ]
  },
  {
    id: "9",
    title: "Pulp Fiction",
    description: "Film prati nekoliko povezanih priča o kriminalcima u Los Angelesu. Vincent Vega (John Travolta) i Jules Winnfield (Samuel L. Jackson) su plaćeni ubice, a Butch Coolidge (Bruce Willis) je boks koji se bori sa mafijašima. Tarantino je revolucionisao film sa svojim jedinstvenim stilom, dijalozima i nekonvencionalnom naracijom.",
    genre: "Drama",
    duration: 154,
    director: "Quentin Tarantino",
    actors: ["John Travolta", "Samuel L. Jackson", "Bruce Willis", "Uma Thurman"],
    releaseDate: "1994-10-14",
    projectionTimes: ["2025-02-06T21:00:00", "2025-02-07T22:00:00", "2025-02-08T20:00:00"],
    ticketPrice: 380,
    trailerUrl: "https://www.youtube.com/embed/s7EdQ4FqbhY",
    posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    reviews: [
      {
        id: "11",
        userName: "Aleksandar",
        rating: 5,
        comment: "Kultni film koji je promenio kako se prave filmovi. Dijalog je apsolutno genijalan!",
        createdAt: "2024-12-31T18:45:00",
        projectionId: "9"
      },
      {
        id: "12",
        userName: "Teodora",
        rating: 4,
        comment: "Odličan film sa jedinstvenim stilom. Priča je komplikovana ali vredi gledanja.",
        createdAt: "2024-12-30T15:20:00",
        projectionId: "9"
      }
    ]
  },
  {
    id: "10",
    title: "The Shawshank Redemption",
    description: "Andy Dufresne (Tim Robbins) je osuđen na doživotnu robiju za ubistvo svoje žene, iako tvrdi da je nevin. U zatvoru Shawshank, on se sprijatelji sa Redom (Morgan Freeman) i koristi svoje bankarsko znanje da pomogne zatvorskim čuvarima. Film istražuje teme nade, prijateljstva i ljudskog dostojanstva.",
    genre: "Drama",
    duration: 142,
    director: "Frank Darabont",
    actors: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"],
    releaseDate: "1994-09-22",
    projectionTimes: ["2025-02-09T19:00:00", "2025-02-10T20:00:00", "2025-02-11T18:00:00"],
    ticketPrice: 350,
    trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_.jpg",
    reviews: [
      {
        id: "13",
        userName: "Dragan",
        rating: 5,
        comment: "Najbolji film ikada snimljen! Priča o nadi i prijateljstvu koja te dirne do srži.",
        createdAt: "2024-12-29T14:10:00",
        projectionId: "10"
      },
      {
        id: "14",
        userName: "Jelena",
        rating: 5,
        comment: "Remek-delo koje te uči o važnosti nade i ljudskog dostojanstva.",
        createdAt: "2024-12-28T19:30:00",
        projectionId: "10"
      }
    ]
  }
];

// Mock API
export const fetchProjections = async (): Promise<Projection[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProjections), 500); // 500ms delay (Simulacija API poziva)
  });
};

export const getProjectionById = async (id: string): Promise<Projection | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProjections.find(p => p.id === id)), 300); // 300ms delay (Simulacija API poziva)
  });
};