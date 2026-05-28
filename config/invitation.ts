export const invitation = {
  mladenci: {
    ona: "Amajla",
    on: "Armin",
    monogram: "A & A",
  },

  uvod: "Pozivamo Vas da zajedno proslavimo dan našeg vjenčanja",

  datum: {
    dan: "04",
    danUSedmici: "Subota",
    mjesec: "07",
    godina: "2026",
    prikazDatum: "04.07.2026.",
  },

  raspored: [
    {
      id: "opcinska",
      vrijeme: "15:00",
      naziv: "Općinsko vjenčanje",
      lokacija: "Vogošća",
      ikona: "⚖️",
    },
    {
      id: "serijatska",
      vrijeme: "16:00",
      naziv: "Šerijatsko vjenčanje",
      lokacija: "",
      ikona: "🌙",
    },
    {
      id: "okupljanje",
      vrijeme: "17:00 – 18:00",
      naziv: "Okupljanje gostiju",
      lokacija: "LA DELICIA Galerija",
      adresa: "Dževada Haverića 6 (Sarajevo Tower)",
      ikona: "🥂",
    },
    {
      id: "vecera",
      vrijeme: "18:00",
      naziv: "Večera",
      lokacija: "LA DELICIA Galerija",
      ikona: "🍽️",
    },
    {
      id: "slikanje",
      vrijeme: "20:00",
      naziv: "Slikanje sa mladencima",
      lokacija: "",
      ikona: "📸",
    },
  ],

  restoran: {
    naziv: "LA DELICIA Galerija",
    adresa: "Dževada Haverića 6 (Sarajevo Tower)",
    // Zamijenite ovaj link sa stvarnim Google Maps linkom za restoran
    googleMapsUrl: "https://maps.google.com/?q=Sarajevo+Tower+Djevada+Havericaa+6+Sarajevo",
  },

  zakljucak: "Molimo Vas da nam svoje prisustvo potvrdite.",

  // RSVP krajnji rok (opcionalno)
  rsvpRok: "20.06.2026.",
};

export type Invitation = typeof invitation;
