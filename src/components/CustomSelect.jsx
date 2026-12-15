import React from 'react';
import { Label } from './ui';

export default function CustomSelect({
  value: e,
  onChange: t,
  options: s,
  label: i,
  className: o = ""
}) {
  return <div className={o}><Label className="text-sm font-medium text-gray-700 mb-2 block">{i}</Label><select className="w-full h-12 border border-gray-200 rounded-lg px-4 py-2 focus:border-blue-500 focus:ring-blue-500 focus:outline-none transition-all bg-white" value={e} onChange={l => t(l.target.value)}>{s.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}</select></div>;
}
