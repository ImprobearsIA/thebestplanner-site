/* ÚNICA fuente de promos temporales de TheBestPlanner.
   - Especial -90% (INTERNO, sin fecha visible): hasta 06-ene-2027 23:59:59 America/Mexico_City (UTC-6) = epoch 1799301599. Al pasar vuelve solo a -60% Fundadores.
   - Fundadores -60% (INTERNO): 31-ene-2027 23:59:59 America/Mexico_City (UTC-6) = epoch 1801461599.
   El servidor (apps/api/tbp_routes.py) tiene las mismas constantes y fija el monto real cobrado. */
window.TBP_XMAS90_END_MS = 1799301599000;
window.TBP_PROMO_END_MS = 1801461599000;
