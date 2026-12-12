import { createElement, useRef } from 'react';
import { useInView } from '../../utils/useInView.js';

// Блок плавно появляется, когда до него долистали
export default function Reveal({ as = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const classes = `reveal${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`;

  return createElement(as, { ref, className: classes, ...rest }, children);
}
