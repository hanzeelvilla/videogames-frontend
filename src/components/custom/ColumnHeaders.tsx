export const ColumnHeaders = () => {
  return (
    <div className="grid grid-cols-[minmax(0,2.2fr)_150px_160px_170px_120px] gap-4 border-b-2 border-dashed border-border px-5 pb-3.5 font-display text-[11px] tracking-wide text-muted-foreground">
      <div>JUEGO</div>
      <div>CONSOLA</div>
      <div>LANZAMIENTO</div>
      <div>ESTRELLAS</div>
      <div className="text-right">ACCIONES</div>
    </div>
  );
};
