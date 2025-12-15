import { PencilLine } from "lucide-react";
import ConexelLogo from "../../assets/logo/conexellogo.svg";

export default function Sidebar() {
  return (
    <aside
      className="
        h-full
        w-[48px]
        bg-[#202123]
        border-r
        border-white/10
        flex
        flex-col
        items-center
        justify-between
        py-4
      "
    >
      {/* TOP */}
      <div className="flex flex-col items-center gap-4">
        {/* Logo (um pouco mais para cima) */}
        <div className="-mt-1 flex h-11 w-full items-center justify-center">
          <img
            src={ConexelLogo}
            alt="Conexel"
            className="h-8 w-8 opacity-95"
          />
        </div>

        {/* Divider (mais próximo do logo) */}
        <div className="-mt-1 h-px w-5 bg-white/20" />

        {/* Single Action */}
        <SidebarIcon />
      </div>

      {/* BOTTOM */}
      <div className="flex flex-col items-center -mt-6">
        {/* Divider */}
        <div className="mb-7 h-px w-5 bg-white/20" />

        {/* Avatar */}
        <div className="h-8 w-8 rounded-full bg-[#3A3A3A]" />
      </div>
    </aside>
  );
}

/* ---------------------------------- */
/* Pencil Icon                        */
/* ---------------------------------- */

function SidebarIcon() {
  return (
    <button
      className="
        h-8
        w-8
        flex
        items-center
        justify-center
        rounded-md
        text-white/80
        hover:text-white
        hover:bg-white/10
        transition
      "
    >
        <PencilLine size={16} />
    </button>
  );
}
