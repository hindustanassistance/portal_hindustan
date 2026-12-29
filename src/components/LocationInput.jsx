import React from 'react';
import { MapPin } from 'lucide-react';
import { Input } from './ui';
import { useMapsLibrary } from '@vis.gl/react-google-maps';

export default function LocationInput({
  value: e,
  onChange: t,
  placeholder: s,
  icon: Icon = MapPin
}) {
  const o = React.useRef(null),
    l = useMapsLibrary("places");
  return React.useEffect(() => {
    if (!l || !o.current) return;
    const u = new google.maps.places.Autocomplete(o.current, {
      componentRestrictions: { country: "in" },
      fields: ["formatted_address", "geometry", "name"]
    });
    return u.addListener("place_changed", () => {
      const p = u.getPlace();
      const loc = p.geometry?.location;
      const coords = loc ? { lat: loc.lat(), lng: loc.lng() } : null;
      p.formatted_address ? t(p.formatted_address, coords) : p.name && t(p.name, coords);
    }), () => u.unbindAll();
  }, [l, t]), <div className="relative"><Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" /><Input ref={o} value={e} onChange={u => t(u.target.value, null)} placeholder={s} className="pl-10 h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500 transition-all" /></div>;
}
