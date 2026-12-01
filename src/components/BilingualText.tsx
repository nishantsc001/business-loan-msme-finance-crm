'use client';

import React from 'react';
import { useLanguage } from './LanguageContext';

export function T({ en, hi }: { en: React.ReactNode; hi: React.ReactNode }) {
  const { isHi } = useLanguage();
  return <>{isHi ? hi : en}</>;
}
