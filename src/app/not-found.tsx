import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#a36012]">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-4xl font-black text-[#11141a]">
        No encontramos esa guía de iluminación
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
        Es posible que la dirección haya cambiado. Puedes calcular tus lúmenes o explorar nuestras categorías activas.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#11141a] px-5 py-2.5 font-display text-sm font-bold text-[#f5c16c]"
        >
          Ir al Inicio
        </Link>
        <Link
          href="/calculadora/"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 font-display text-sm font-bold text-[#11141a]"
        >
          Abrir Calculadora
        </Link>
      </div>
    </div>
  );
}
