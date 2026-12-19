import { createElement, useEffect, useRef } from 'react';
import { register } from '../build/engine.js';

// One buildable layer. Its children stay empty until an agent builds it.
// `id` keeps a layer built when it remounts (for example after a filter change).
export default function Build({ as = 'div', id, className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => register(ref.current, id), [id]);
  return createElement(as, { ref, className: `bl ${className}`, 'data-build': 'hidden', ...rest }, children);
}
