import { useEffect, useState } from 'react';
import { getServiceOptions } from '../services/providers';
import type { ServiceOptions } from '../types/proposal';
import SpecularButton from './SpecularButton';
import './QuoteStart.css';

type Props = {
  mode: 'single' | 'multiple' | null;
  busy: boolean;
  onChoose: (mode: 'single' | 'multiple', service?: string) => void;
};

export function QuoteStart({ mode, busy, onChoose }: Props) {
  const [options, setOptions] = useState<ServiceOptions['options']>([]);
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (mode !== 'single') return;
    const controller = new AbortController();
    setLoading(true); setError('');
    getServiceOptions('__all__', 'Ilo', null, controller.signal)
      .then(result => { if (!controller.signal.aborted) setOptions(result.options); })
      .catch(reason => { if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : 'No pude cargar los servicios.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [mode, revision]);

  if (mode === null) return <section className="quote-start" aria-label="Elegir tipo de cotización">
    <p className="quote-start-title">¿Qué te gustaría cotizar?</p>
    <p>Elige una opción. Después te preguntaremos lo necesario para encontrar precios según tu evento y presupuesto.</p>
    <div className="quote-start-actions">
      <SpecularButton type="button" disabled={busy} onClick={() => onChoose('single')}>Un servicio</SpecularButton>
      <SpecularButton type="button" variant="ghost" disabled={busy} onClick={() => onChoose('multiple')}>Varios servicios</SpecularButton>
    </div>
    <small>También puedes contarme directamente qué necesitas en el chat.</small>
  </section>;

  if (mode !== 'single') return null;
  return <form className="quote-start quote-start-service" onSubmit={event => { event.preventDefault(); if (selected && !busy) onChoose('single', selected); }}>
    <fieldset disabled={busy || loading || !!error}>
      <legend>Elige el servicio que necesitas</legend>
      <p>Selecciona uno de los servicios registrados en Ilo. Después dime para qué evento lo quieres; así comprobaremos las opciones compatibles.</p>
      {loading && <p role="status">Cargando servicios disponibles…</p>}
      {!loading && !error && !options.length && <p>No hay servicios registrados en Ilo por ahora. Puedes describir lo que necesitas en el chat.</p>}
      {!loading && !error && !!options.length && <div className="quote-start-list">{options.map(option =>
        <label key={option.category} className={selected === option.category ? 'is-selected' : ''}>
          <input type="radio" name="single-service" value={option.category} checked={selected === option.category} onChange={() => setSelected(option.category)}/>
          <span>{option.category}</span>
        </label>
      )}</div>}
      {!loading && !error && !!options.length && <SpecularButton type="submit" disabled={!selected || busy}>Continuar con {selected || 'mi servicio'}</SpecularButton>}
    </fieldset>
    {error && <p role="alert">{error}</p>}
    {error && <SpecularButton type="button" variant="ghost" size="sm" onClick={() => setRevision(value => value + 1)}>Reintentar</SpecularButton>}
    <button className="quote-start-back" type="button" onClick={() => onChoose('multiple')} disabled={busy}>Prefiero cotizar varios servicios</button>
  </form>;
}
