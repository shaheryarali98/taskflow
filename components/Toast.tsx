'use client';

import { useEffect, useState, useRef } from 'react';
import styles from './Toast.module.css';

interface ToastItem {
  id: number;
  msg: string;
  type: string;
}

let _notify: (msg: string, type?: string) => void = () => {};

export function notify(msg: string, type = '') {
  _notify(msg, type);
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counter = useRef(0);

  useEffect(() => {
    _notify = (msg, type = '') => {
      const id = ++counter.current;
      setToasts(prev => [...prev, { id, msg, type }]);
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 2800);
    };
  }, []);

  return (
    <div className={styles.container}>
      {toasts.map(t => (
        <div key={t.id} className={[styles.toast, t.type ? styles[t.type] : ''].join(' ')}>
          {t.type === 'success' && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          )}
          {t.type === 'error' && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          )}
          {t.msg}
        </div>
      ))}
    </div>
  );
}
