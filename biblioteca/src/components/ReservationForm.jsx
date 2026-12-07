
import { useState } from "react";

function ReservationForm({ onReserve }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const emailValue = email.trim();
    const atIndex = emailValue.indexOf("@");
    const dotIndex = emailValue.lastIndexOf(".");

    if (
      !emailValue ||
      atIndex < 1 ||
      dotIndex < atIndex + 2 ||
      dotIndex === emailValue.length - 1
    ) {
      setError("Digite seu e-mail para continuar.");
      setSuccess("");
      return;
    }

    onReserve(emailValue);

    setEmail("");
    setError("");
    setSuccess("Sua reserva foi registrada com sucesso!");
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
    setError("");
    setSuccess("");
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-8">
      <div className="bg-white border border-[#efc2d1] rounded-2xl p-6 shadow-sm dark:bg-[#3b2632] dark:border-[#684052] transition-colors duration-300">
        <div className="text-center mb-5">
          <h2 className="text-2xl font-serif font-bold text-[#a64c69] dark:text-[#f8dce5]">
            Faça sua reserva ♡
          </h2>

          <p className="text-sm text-[#966477] mt-2 dark:text-[#d9b6c5]">
            Cadastre seu e-mail para solicitar uma reserva.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#754357] mb-2 dark:text-[#f8dce5]"
          >
            Seu e-mail
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="seuemail@exemplo.com"
            className="w-full border border-[#edbfd0] rounded-xl px-4 py-3 text-sm text-[#754357] outline-none focus:ring-2 focus:ring-[#d68ba5] focus:border-[#a64c69] transition dark:bg-[#523344] dark:text-white dark:border-[#684052] dark:placeholder:text-[#c99aaa]"
          />

          {error && (
            <p className="text-red-500 text-sm mt-2">{error}</p>
          )}

          {success && (
            <p className="text-green-600 text-sm mt-2">{success}</p>
          )}

          <button
            type="submit"
            className="w-full mt-4 bg-[#a64c69] text-white rounded-full py-3 font-semibold hover:bg-[#bd7892] focus:outline-2 focus:outline-offset-2 focus:outline-[#a64c69] transition"
          >
            Reservar
          </button>
        </form>
      </div>
    </section>
  );
}

export default ReservationForm;
