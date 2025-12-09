"use client";


import { useState } from "react";
import { useRouter } from "next/navigation"; 


export default function LoginPage() {
     const router = useRouter();


  const [naziv, setNaziv] = useState("");
  const [sifra, setSifra] = useState("");

  function handleLogin() {
    if(sifra == "1234" && naziv == "Butik 72") router.push("/home");
    else alert("Pogresna sifra");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      {/* LUKSUZNI PLAVI PANEL */}
      <div className="w-full max-w-md bg-gradient-to-br from-[#0A1B4B] via-[#1565C0] to-[#2196F3] rounded-3xl shadow-2xl p-10 text-white">

        {/* NASLOV */}
        <h1 className="text-3xl font-bold text-center mb-8 tracking-wide opacity-90">
          Butik 13
        </h1>

        {/* NAZIV */}
        <input
          type="text"
          placeholder="Naziv"
          value={naziv}
          onChange={(e) => setNaziv(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-white/20 placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
        />

        {/* ŠIFRA */}
        <input
          type="password"
          placeholder="Šifra"
          value={sifra}
          onChange={(e) => setSifra(e.target.value)}
          className="w-full p-3 mb-6 rounded-xl bg-white/20 placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
        />

        {/* DUGME */}
        <button
          onClick={handleLogin}
          className="w-full py-3 bg-white text-blue-900 font-semibold rounded-xl shadow-md hover:bg-blue-100 transition"
        >
          Uloguj se
        </button>

      </div>
    </div>
  );
}
