import React from 'react';
import { Car, Navigation, Wrench, Shield, Clock, Phone, Route, MapPin, ArrowRight, Loader2 as LoaderCircle, Calculator } from 'lucide-react';
import { Card, Label, Button } from '../components/ui';
import { APIProvider } from '@vis.gl/react-google-maps';
import { websiteApi, endpoints } from '../api/client';
import Head from '../components/Head';
import ServiceCard from '../components/ServiceCard';
import CustomSelect from '../components/CustomSelect';
import LocationInput from '../components/LocationInput';

export default function CostCulator() {
  const [e, t] = React.useState(""),
    [s, i] = React.useState(""),
    [o, l] = React.useState(""),
    [u, p] = React.useState(null),
    [f, m] = React.useState(null),
    [y, j] = React.useState("flatbed"),
    [b, S] = React.useState("2wheeler"),
    [E, R] = React.useState("hatchback"),
    [_, A] = React.useState("fuelDelivery"),
    [N, k] = React.useState(!1),
    [T, P] = React.useState(!0),
    [ratePerKmState, setRatePerKmState] = React.useState(null),
    [rsaConfig, setRsaConfig] = React.useState(null);
  React.useEffect(() => {
    websiteApi.get(endpoints.rsaOptions()).then(res => {
      if (res.data?.res === "success" && res.data?.data) {
        setRsaConfig(res.data.data);
      }
    }).catch(() => {});
  }, []);
  React.useEffect(() => {
    navigator.geolocation ? navigator.geolocation.getCurrentPosition(ue => {
      const me = new google.maps.LatLng(ue.coords.latitude, ue.coords.longitude);
      new google.maps.Geocoder().geocode({
        location: me
      }, (I, q) => {
        q === "OK" && I[0] && t(I[0].formatted_address), P(!1);
      });
    }, () => P(!1)) : P(!1);
  }, []);
  const D = () => {
      if (!e || !s || !o) {
        alert("Please fill all required fields");
        return;
      }
      k(!0), new google.maps.DirectionsService().route({
        origin: e,
        destination: s,
        travelMode: google.maps.TravelMode.DRIVING
      }, async (me, ie) => {
        if (ie === "OK") {
          const I = me.routes[0].legs[0].distance.value / 1e3;
          try {
            const calcRes = await websiteApi.post(endpoints.rsaCalculate(), {
              service_type: o,
              distance_km: I,
              origin: e,
              destination: s,
              towing_method: y,
              vehicle_type: b,
              taxi_type: E,
              repair_type: _
            });
            const calcData = calcRes.data?.data;
            if (calcData) {
              p(calcData.billable_distance_km);
              m(calcData.total_cost);
              setRatePerKmState(calcData.rate_per_km);
              k(!1);
              return;
            }
          } catch (err) {
            console.warn("RSA API calculate fallback:", err);
          }
          const minKm = rsaConfig?.min_km || 40;
          const q = Math.max(I, minKm);
          p(q), setRatePerKmState(null), m(Math.floor(q * F()));
          k(!1);
        } else k(!1), alert("Route error: " + ie);
      });
    },
    F = () => {
      if (o === "towing") {
        let ue = 0;
        return y === "flatbed" ? ue = 55 : y === "zeroDegree" ? ue = 80 : y === "underLift" && (ue = 40), b === "2wheeler" ? ue += 5 : b === "commercial" && (ue += 10), ue;
      } else {
        if (o === "taxi") return E === "hatchback" ? 15 : 25;
        if (o === "repair") return {
          fuelDelivery: 12,
          flatTyre: 15,
          batteryJumpStart: 12,
          keyLockout: 20
        }[_];
      }
      return 0;
    },
    V = [{
      id: "towing",
      title: "Towing Service",
      description: "Professional vehicle towing",
      icon: Car
    }, {
      id: "taxi",
      title: "Taxi Service",
      description: "Quick transportation",
      icon: Navigation
    }, {
      id: "repair",
      title: "Roadside Repair",
      description: "On-site vehicle repair",
      icon: Wrench
    }],
    K = rsaConfig?.towing_methods || [{
      value: "flatbed",
      label: "Flatbed Towing (₹55/km)"
    }, {
      value: "zeroDegree",
      label: "Zero Degree Towing (₹80/km)"
    }, {
      value: "underLift",
      label: "Under Lift Towing (₹40/km)"
    }],
    he = rsaConfig?.vehicle_types || [{
      value: "2wheeler",
      label: "2-Wheeler (+₹5/km)"
    }, {
      value: "4wheeler",
      label: "4-Wheeler (Standard)"
    }, {
      value: "commercial",
      label: "Commercial Vehicle (+₹10/km)"
    }],
    ce = rsaConfig?.taxi_options || [{
      value: "hatchback",
      label: "Hatchback (₹15/km)"
    }, {
      value: "sedan",
      label: "Sedan (₹25/km)"
    }],
    te = rsaConfig?.repair_options || [{
      value: "fuelDelivery",
      label: "Fuel Delivery (₹12/km)"
    }, {
      value: "flatTyre",
      label: "Flat Tyre Repair (₹15/km)"
    }, {
      value: "batteryJumpStart",
      label: "Battery Jump Start (₹12/km)"
    }, {
      value: "keyLockout",
      label: "Key Lock-Out (₹20/km)"
    }];
  return <><Head title="Hindustan Assistance - RSA Calculator" /><APIProvider apiKey="AIzaSyCLHN0pi6f8JptiuHTaP6GPScSohZSh9aM" libraries={["places"]}><div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50"><div className="container mx-auto px-4 py-12 sm:py-20"><div className="text-center max-w-3xl mx-auto pb-8"><div className="flex items-center justify-center space-x-2 mb-4"><div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" /><span className="text-primary font-semibold">RSA CALCULATOR</span><div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" /></div><h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Roadside Assistance Calculator</h1><p className="text-gray-600 text-base sm:text-xl mb-8">Get instant quotes for towing, taxi, and repair services across India</p><div className="flex justify-center flex-wrap gap-3 sm:gap-6"><div className="flex items-center text-sm text-gray-600 bg-green-50 px-4 py-2 rounded-full"><Shield className="w-4 h-4 mr-2 text-green-600" />24/7 Service Available</div><div className="flex items-center text-sm text-gray-600 bg-blue-50 px-4 py-2 rounded-full"><Clock className="w-4 h-4 mr-2 text-primary" />Quick Response Time</div><div className="flex items-center text-sm text-gray-600 bg-orange-50 px-4 py-2 rounded-full"><Phone className="w-4 h-4 mr-2 text-destructive" />Professional Support</div></div></div><div className="max-w-4xl mx-auto"><Card className="p-4 sm:p-8 shadow-xl mb-8"><div className="flex items-center mb-6"><div className="p-2 bg-blue-100 rounded-lg mr-3"><Route className="w-6 h-6 text-primary" /></div><h2 className="text-xl sm:text-2xl font-bold text-gray-900">Plan Your Route</h2></div><div className="grid md:grid-cols-2 gap-6"><div><Label className="text-sm font-medium text-gray-700 mb-2 block">Starting Location</Label><LocationInput value={e} onChange={t} placeholder={T ? "Getting your location..." : "Enter start location"} icon={MapPin} /></div><div><Label className="text-sm font-medium text-gray-700 mb-2 block">Destination</Label><LocationInput value={s} onChange={i} placeholder="Enter destination" icon={Navigation} /></div></div>{e && s && <div className="mt-6 p-4 bg-gray-50 rounded-lg"><div className="flex flex-wrap items-center gap-2 text-sm text-gray-600"><MapPin className="w-4 h-4 shrink-0" /><span className="font-medium break-words">{e}</span><ArrowRight className="w-4 h-4 shrink-0" /><Navigation className="w-4 h-4 shrink-0" /><span className="font-medium break-words">{s}</span></div></div>}</Card><Card className="p-4 sm:p-8 shadow-xl mb-8"><h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Select Service Type</h2><div className="grid gap-4">{V.map(ue => <ServiceCard key={ue.id} title={ue.title} description={ue.description} icon={ue.icon} isSelected={o === ue.id} onClick={() => l(ue.id)} color={ue.color} />)}</div></Card>{o === "towing" && <Card className="p-4 sm:p-8 shadow-xl mb-8 border-blue-200 bg-blue-50"><h3 className="text-xl font-bold text-primary mb-6">Towing Service Options</h3><div className="grid md:grid-cols-2 gap-6"><CustomSelect value={b} onChange={S} options={he} label="Vehicle Type" /><CustomSelect value={y} onChange={j} options={K} label="Towing Method" /></div></Card>}{o === "taxi" && <Card className="p-4 sm:p-8 shadow-xl mb-8 border-green-200 bg-green-50"><h3 className="text-xl font-bold text-green-900 mb-6">Taxi Service Options</h3><div className="max-w-md"><CustomSelect value={E} onChange={R} options={ce} label="Vehicle Type" /></div></Card>}{o === "repair" && <Card className="p-4 sm:p-8 shadow-xl mb-8 border-orange-200 bg-orange-50"><h3 className="text-xl font-bold text-orange-900 mb-6">Repair Service Options</h3><div className="max-w-md"><CustomSelect value={_} onChange={A} options={te} label="Service Type" /></div></Card>}<div className="text-center mb-8"><Button onClick={D} disabled={N || !o || !e || !s} className="w-full sm:w-auto px-6 sm:px-12 py-3 sm:py-4 h-auto bg-primary hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-base sm:text-lg rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl">{N ? <><LoaderCircle className="w-6 h-6 mr-3 animate-spin" />Calculating Route & Price...</> : <><Calculator className="w-6 h-6 mr-3" />Calculate Service Cost</>}</Button></div>{f !== null && <Card className="p-4 sm:p-8 shadow-2xl bg-gradient-to-r from-green-50 to-emerald-50 border-green-200"><div className="text-center mb-6"><div className="p-3 bg-green-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center"><Calculator className="w-8 h-8 text-destructive" /></div><h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Service Cost Breakdown</h3></div><div className="max-w-2xl mx-auto"><div className="grid md:grid-cols-2 gap-6 mb-8"><div className="bg-white rounded-lg p-6 text-center"><p className="text-gray-600 text-sm font-medium mb-2">Total Distance</p><p className="text-3xl font-bold text-gray-900">{u == null ? void 0 : u.toFixed(1)} <span className="text-lg">km</span></p></div><div className="bg-white rounded-lg p-6 text-center"><p className="text-gray-600 text-sm font-medium mb-2">Rate per KM</p><p className="text-3xl font-bold text-gray-900">₹{ratePerKmState ?? F()}</p></div></div><div className="bg-white rounded-xl p-6 sm:p-8 text-center mb-6"><p className="text-gray-600 text-lg font-medium mb-2">Total Service Cost</p><p className="text-4xl sm:text-5xl font-bold text-destructive mb-2">₹{f}</p><p className="text-gray-500 capitalize">{o} Service • {u == null ? void 0 : u.toFixed(1)} km</p></div><div className="bg-green-100 rounded-lg p-4 sm:p-6"><h4 className="font-semibold text-green-800 mb-3 flex items-center"><Shield className="w-5 h-5 mr-2" />Important Information</h4><ul className="text-sm text-green-700 space-y-2"><li>• Minimum 40km charge applies to all services</li><li>• Toll taxes and parking charges are additional</li><li>• Final cost may vary based on traffic and route conditions</li><li>• 24/7 customer support available for assistance</li></ul></div></div></Card>}</div></div></div></APIProvider></>;
}
