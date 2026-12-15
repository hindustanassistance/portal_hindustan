import React from 'react';
import { Card } from './ui';

export default function ServiceCard({
  title: e,
  description: t,
  icon: s,
  isSelected: i,
  onClick: o,
  color: l
}) {
  return <Card className={`p-4 cursor-pointer transition-all duration-200 hover:shadow-lg ${i ? "border-blue-500 bg-blue-50 shadow-md" : "border-gray-200 hover:border-gray-300"}`} onClick={o}><div className="flex items-center space-x-3"><div className={`p-2 rounded-lg ${i && "bg-gray-100"}`}><s className={`w-6 h-6 ${i ? "text-destructive" : "text-gray-600"}`} /></div><div><h3 className="font-semibold text-gray-900">{e}</h3><p className="text-sm text-gray-600">{t}</p></div></div></Card>;
}
