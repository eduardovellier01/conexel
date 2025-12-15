export default function CanvasPanel() {
    return (
      <section className="relative h-full w-full bg-black overflow-hidden">
        {/* Dotted background */}
        <div
          className="
            absolute inset-0
            bg-[radial-gradient(circle,_rgba(255,255,255,0.25)_1px,_transparent_1px)]
            [background-size:24px_24px]
            opacity-30
          "
        />
  
        {/* Future canvas content */}
        <div className="relative z-10 h-full w-full">
          {/* vazio por enquanto */}
        </div>
      </section>
    );
  }
  