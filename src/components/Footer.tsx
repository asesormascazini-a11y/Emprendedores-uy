import { WHATSAPP_CONTACTO } from "@/lib/constants";
import { linkWhatsApp } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Emprendedores UY — un espacio para que los emprendimientos uruguayos
          se muestren y se encuentren.
        </p>
        <a
          href={linkWhatsApp(
            WHATSAPP_CONTACTO,
            "Hola, les escribo desde Emprendedores UY."
          )}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 font-medium text-brand-700 hover:underline"
        >
          Escribinos por WhatsApp
        </a>
      </div>
    </footer>
  );
}
