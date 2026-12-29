import React from 'react';
import {
  Calculator,
  Car,
  CheckCircle2,
  Clock,
  Layers,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  Send,
  Shield,
  Truck,
  User,
} from 'lucide-react';
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import toast from 'react-hot-toast';
import { websiteApi, endpoints, CRM_API_BASE } from '../api/client';
import Head from '../components/Head';
import LocationInput from '../components/LocationInput';

const CRM_GOOGLE_MAPS_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBp6TVb35SYvS6_vRHVuloZjRcHyzQM--s';

function resolveMediaUrl(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  return `${CRM_API_BASE}/${String(url).replace(/^\/+/, '')}`;
}

function CalculatorContent() {
  const geocodingLib = useMapsLibrary('geocoding');
  const routesLib = useMapsLibrary('routes');

  // Masters from CRM API
  const [serviceCategories, setServiceCategories] = React.useState([]);
  const [brands, setBrands] = React.useState([]);
  const [models, setModels] = React.useState([]);
  const [vehicleTypes, setVehicleTypes] = React.useState([]);
  const [breakEvents, setBreakEvents] = React.useState([]);
  const [currencySymbol, setCurrencySymbol] = React.useState('₹');

  // Form State
  const [serviceCategoryId, setServiceCategoryId] = React.useState('');
  const [pickupLocation, setPickupLocation] = React.useState('');
  const [pickupCoords, setPickupCoords] = React.useState(null);
  const [dropLocation, setDropLocation] = React.useState('');
  const [dropCoords, setDropCoords] = React.useState(null);
  const [brandId, setBrandId] = React.useState('');
  const [vehicleTypeId, setVehicleTypeId] = React.useState('');
  const [modelId, setModelId] = React.useState('');
  const [breakEventId, setBreakEventId] = React.useState('');

  // Customer Details for Lead
  const [customerName, setCustomerName] = React.useState('');
  const [customerPhone, setCustomerPhone] = React.useState('');
  const [customerEmail, setCustomerEmail] = React.useState('');
  const [customerCity, setCustomerCity] = React.useState('');
  const [vehicleNumber, setVehicleNumber] = React.useState('');
  const [remark, setRemark] = React.useState('');

  // Calculation, Nearby Providers & Lead State
  const [locating, setLocating] = React.useState(true);
  const [locationAccuracyMsg, setLocationAccuracyMsg] = React.useState('');
  const [calculating, setCalculating] = React.useState(false);
  const [sendingLead, setSendingLead] = React.useState(false);
  const [estimate, setEstimate] = React.useState(null);
  const [nearbyProviders, setNearbyProviders] = React.useState([]);
  const [selectedProviderIndex, setSelectedProviderIndex] = React.useState(0);
  const [leadCreated, setLeadCreated] = React.useState(null);
  const [leadStatus, setLeadStatus] = React.useState(null); // 'created' | 'already_sent'
  const lastSubmittedKeyRef = React.useRef('');
  const routeCacheRef = React.useRef(new Map());
  const calcCacheRef = React.useRef(new Map());

  // Load Service Categories + CRM Calculator Masters
  React.useEffect(() => {
    let active = true;
    Promise.allSettled([
      websiteApi.get(endpoints.serviceCategories()),
      websiteApi.get(endpoints.rsaOptions()),
      websiteApi.get(endpoints.brands()),
    ]).then(([catRes, optRes, brandRes]) => {
      if (!active) return;

      if (catRes.status === 'fulfilled') {
        const catRows = catRes.value.data?.data ?? catRes.value.data ?? [];
        if (Array.isArray(catRows) && catRows.length > 0) {
          setServiceCategories(catRows);
        }
      }

      if (optRes.status === 'fulfilled' && optRes.value.data?.data) {
        const d = optRes.value.data.data;
        setCurrencySymbol(d.currency_symbol || '₹');
        const masters = d.crm_masters || {};
        if (Array.isArray(masters.service_categories) && masters.service_categories.length > 0) {
          setServiceCategories((prev) => (prev.length > 0 ? prev : masters.service_categories));
        }
        if (Array.isArray(masters.vehicle_types)) setVehicleTypes(masters.vehicle_types);
        if (Array.isArray(masters.brands) && masters.brands.length > 0) setBrands(masters.brands);
        if (Array.isArray(masters.break_events)) setBreakEvents(masters.break_events);
      }

      if (brandRes.status === 'fulfilled') {
        const bRows = brandRes.value.data?.data ?? brandRes.value.data ?? [];
        if (Array.isArray(bRows) && bRows.length > 0) {
          setBrands((prev) => (prev.length > 0 ? prev : bRows));
        }
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const detectCurrentLocation = React.useCallback(
    (isManual = false) => {
      if (!navigator.geolocation || !geocodingLib) {
        setLocating(false);
        if (isManual) toast.error('Location access is not available in this browser.');
        return;
      }
      setLocating(true);
      setLocationAccuracyMsg('');

      let bestPos = null;
      let settled = false;
      let watchId = null;
      let settleTimer = null;
      let refineScheduled = false;

      const finishWithPos = (pos) => {
        if (settled) return;
        settled = true;
        if (watchId != null) navigator.geolocation.clearWatch(watchId);
        if (settleTimer) clearTimeout(settleTimer);

        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const accuracy = Number(pos.coords.accuracy || 0);
        setPickupCoords({ lat, lng });
        setEstimate(null);
        setNearbyProviders([]);
        setSelectedProviderIndex(0);

        if (accuracy > 3000) {
          setLocationAccuracyMsg(
            `Approx. browser/IP location (~${Math.round(accuracy / 1000)} km range). Type & select exact pickup if needed.`
          );
        } else {
          setLocationAccuracyMsg('');
        }

        const latLng = new window.google.maps.LatLng(lat, lng);
        new geocodingLib.Geocoder().geocode({ location: latLng }, (results, status) => {
          if (status === 'OK' && Array.isArray(results) && results.length > 0) {
            const best =
              results.find(
                (r) =>
                  !r.types?.includes('plus_code') &&
                  !/^[A-Z0-9]{4}\+[A-Z0-9]{2,}/i.test(String(r.formatted_address || '').trim())
              ) || results[0];
            setPickupLocation(best.formatted_address);
          } else if (isManual) {
            toast.error('Could not resolve address for current coordinates.');
          }
          setLocating(false);
        });
      };

      const runFastFallback = () => {
        navigator.geolocation.getCurrentPosition(
          (pos) => finishWithPos(pos),
          (err) => {
            if (settled) return;
            settled = true;
            setLocating(false);
            if (isManual) {
              toast.error(err?.message || 'Unable to detect current location. Please enter it manually.');
            }
          },
          { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
        );
      };

      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          if (!bestPos || (pos.coords.accuracy && pos.coords.accuracy < bestPos.coords.accuracy)) {
            bestPos = pos;
          }
          if (pos.coords.accuracy && pos.coords.accuracy <= 500) {
            finishWithPos(pos);
          } else if (!refineScheduled) {
            // Once first coarse fix arrives, wait up to 1.5s for a finer fix, then accept it
            refineScheduled = true;
            if (settleTimer) clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
              if (bestPos) finishWithPos(bestPos);
            }, 1500);
          }
        },
        (err) => {
          if (settled) return;
          if (bestPos) {
            finishWithPos(bestPos);
            return;
          }
          if (watchId != null) navigator.geolocation.clearWatch(watchId);
          if (settleTimer) clearTimeout(settleTimer);
          if (err?.code === 1) {
            settled = true;
            setLocating(false);
            if (isManual) toast.error('Location permission denied. Please allow location access.');
            return;
          }
          runFastFallback();
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );

      // Overall safety timeout before falling back to fast network location
      settleTimer = setTimeout(() => {
        if (settled) return;
        if (bestPos) {
          finishWithPos(bestPos);
        } else {
          if (watchId != null) navigator.geolocation.clearWatch(watchId);
          runFastFallback();
        }
      }, 6000);
    },
    [geocodingLib]
  );

  React.useEffect(() => {
    if (geocodingLib) {
      detectCurrentLocation(false);
    }
  }, [geocodingLib, detectCurrentLocation]);

  // Load Models when Brand changes
  React.useEffect(() => {
    if (!brandId) {
      setModels([]);
      setModelId('');
      return;
    }
    let active = true;
    websiteApi
      .get(endpoints.models(brandId))
      .then((res) => {
        if (!active) return;
        const rows = res.data?.data ?? res.data?.models ?? res.data ?? [];
        setModels(Array.isArray(rows) ? rows : []);
      })
      .catch(() => {
        if (active) setModels([]);
      });
    return () => {
      active = false;
    };
  }, [brandId]);

  const handleBrandChange = (newBrandId) => {
    setBrandId(newBrandId);
    setModelId('');
    const chosen = brands.find((b) => String(b.id) === String(newBrandId));
    if (chosen?.vehicle_type_id) {
      setVehicleTypeId(String(chosen.vehicle_type_id));
    }
    setEstimate(null);
    setNearbyProviders([]);
    setSelectedProviderIndex(0);
  };

  // Compute 3-leg Google Directions distances & CRM pricing identically to crm_hindustan/admin/towing-calculator
  const enrichProvidersWithGoogleDirections = async (
    providersList,
    pickupOrigin,
    dropDest,
    pickupToDropKmRaw
  ) => {
    const DirectionsServiceCtor = routesLib?.DirectionsService || window.google?.maps?.DirectionsService;
    if (!DirectionsServiceCtor || !Array.isArray(providersList) || providersList.length === 0) {
      return providersList;
    }
    if (!pickupOrigin || !dropDest) {
      return providersList;
    }

    const service = new DirectionsServiceCtor();
    const haversine = (lat1, lng1, lat2, lng2) => {
      const R = 6371;
      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLon = ((lng2 - lng1) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };

    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    const routeSegment = (origin, destination, fallbackKm, attempt = 0) =>
      new Promise((resolve) => {
        service.route(
          {
            origin,
            destination,
            travelMode: window.google.maps.TravelMode.DRIVING,
            unitSystem: window.google.maps.UnitSystem.METRIC,
            avoidHighways: false,
            avoidTolls: false,
          },
          async (response, status) => {
            if (status === 'OK' && response?.routes?.[0]?.legs?.[0]?.distance?.value != null) {
              const leg = response.routes[0].legs[0];
              resolve({
                km: leg.distance.value / 1000,
                durationMin: leg.duration?.value != null ? Math.max(10, Math.round(leg.duration.value / 60)) : null,
              });
            } else if (status === 'OVER_QUERY_LIMIT' && attempt < 2) {
              await sleep(450 * (attempt + 1));
              resolve(await routeSegment(origin, destination, fallbackKm, attempt + 1));
            } else {
              resolve({
                km: fallbackKm,
                durationMin: null,
              });
            }
          }
        );
      });

    const pickupPt =
      typeof pickupOrigin === 'object' && pickupOrigin.lat != null
        ? new window.google.maps.LatLng(Number(pickupOrigin.lat), Number(pickupOrigin.lng))
        : pickupOrigin;
    const dropPt =
      typeof dropDest === 'object' && dropDest.lat != null
        ? new window.google.maps.LatLng(Number(dropDest.lat), Number(dropDest.lng))
        : dropDest;

    const updated = [];
    for (const prov of providersList) {
      if (prov.latitude == null || prov.longitude == null) {
        updated.push(prov);
        continue;
      }
      const provLatLng = new window.google.maps.LatLng(Number(prov.latitude), Number(prov.longitude));

      const fallbackToPickup =
        typeof pickupOrigin === 'object' && pickupOrigin.lat != null
          ? haversine(Number(prov.latitude), Number(prov.longitude), Number(pickupOrigin.lat), Number(pickupOrigin.lng))
          : Number(prov.distance_from_pickup_km || 0);
      const fallbackDropToReturn =
        typeof dropDest === 'object' && dropDest.lat != null
          ? haversine(Number(dropDest.lat), Number(dropDest.lng), Number(prov.latitude), Number(prov.longitude))
          : Number(prov.drop_to_return_km || fallbackToPickup);

      const leg1 = await routeSegment(provLatLng, pickupPt, fallbackToPickup);
      await sleep(120);
      const leg3 = await routeSegment(dropPt, provLatLng, fallbackDropToReturn);
      await sleep(120);

      const providerToPickup = Number(leg1.km);
      const pickupToDrop = Number(pickupToDropKmRaw ?? prov.pickup_to_drop_km ?? 0);
      const dropToReturn = Number(leg3.km);
      const totalDistance = providerToPickup + pickupToDrop + dropToReturn;

      const basePrice = Number(prov.base_price || 0);
      const baseKm = Number(prov.base_km || 0);
      const ratePerKm = Number(prov.rate_per_km || 0);
      const gstPct = Number(prov.gst_percentage || 18);

      let extraDistanceCost = 0;
      let extraDistance = 0;
      if (totalDistance > baseKm) {
        extraDistance = totalDistance - baseKm;
        extraDistanceCost = extraDistance * ratePerKm;
      }
      const subtotal = basePrice + extraDistanceCost;
      const gstAmount = subtotal * (gstPct / 100);
      const approxTotal = subtotal + gstAmount;

      const etaMin = leg1.durationMin ?? Math.max(12, Math.round((providerToPickup / 35) * 60 + 10));
      const etaMax = etaMin + 10;

      updated.push({
        ...prov,
        distance_from_pickup_km: Number(providerToPickup.toFixed(2)),
        pickup_to_drop_km: Number(pickupToDrop.toFixed(2)),
        drop_to_return_km: Number(dropToReturn.toFixed(2)),
        total_distance_km: Number(totalDistance.toFixed(2)),
        extra_km: Number(extraDistance.toFixed(2)),
        extra_distance_cost: Number(extraDistanceCost.toFixed(2)),
        subtotal: Number(subtotal.toFixed(2)),
        gst_amount: Number(gstAmount.toFixed(2)),
        approx_total: Number(approxTotal.toFixed(2)),
        eta_min: etaMin,
        eta_text: `${etaMin}–${etaMax} mins`,
      });
    }

    return updated
      .sort((a, b) => Number(a.distance_from_pickup_km) - Number(b.distance_from_pickup_km))
      .map((p, idx) => ({ ...p, rank: idx + 1 }));
  };

  // Calculate route + fetch Top 3 nearby providers with ETA & Approx pricing (NO auto lead submit)
  const handleCalculate = () => {
    if (!serviceCategoryId) {
      toast.error('Please select a Service Category');
      return;
    }
    if (!pickupLocation || !dropLocation) {
      toast.error('Please enter both Pickup and Drop locations');
      return;
    }
    if (!brandId || !vehicleTypeId) {
      toast.error('Please select a Vehicle Brand');
      return;
    }

    const routeKey = `${pickupLocation.trim().toLowerCase()}|${pickupCoords?.lat ?? ''},${pickupCoords?.lng ?? ''}|${dropLocation.trim().toLowerCase()}|${dropCoords?.lat ?? ''},${dropCoords?.lng ?? ''}`;
    const calcKey = `${serviceCategoryId}|${brandId}|${vehicleTypeId}|${routeKey}`;
    const cachedCalc = calcCacheRef.current.get(calcKey);
    if (cachedCalc) {
      const providersList = Array.isArray(cachedCalc.nearby_providers)
        ? cachedCalc.nearby_providers.slice(0, 3)
        : [];
      setEstimate(cachedCalc);
      setNearbyProviders(providersList);
      setSelectedProviderIndex(0);
      setLeadCreated(null);
      setLeadStatus(null);
      return;
    }

    setCalculating(true);
    setLeadCreated(null);
    setLeadStatus(null);

    const runApiCalculation = async (distanceKm, startCoords, endCoords) => {
      try {
        const res = await websiteApi.post(endpoints.rsaCalculate(), {
          service_category_id: Number(serviceCategoryId),
          brand_id: Number(brandId),
          vehicle_type_id: Number(vehicleTypeId),
          distance_km: distanceKm,
          origin: pickupLocation,
          destination: dropLocation,
          pickup_latitude: startCoords?.lat ?? pickupCoords?.lat ?? undefined,
          pickup_longitude: startCoords?.lng ?? pickupCoords?.lng ?? undefined,
          drop_latitude: endCoords?.lat ?? dropCoords?.lat ?? undefined,
          drop_longitude: endCoords?.lng ?? dropCoords?.lng ?? undefined,
        });

        if (res.data?.res === 'success' && res.data?.data) {
          const calcData = res.data.data;
          const rawProviders = Array.isArray(calcData.nearby_providers)
            ? calcData.nearby_providers.slice(0, 3)
            : [];
          const pOrigin =
            startCoords ||
            (calcData.pickup_latitude != null && calcData.pickup_longitude != null
              ? { lat: calcData.pickup_latitude, lng: calcData.pickup_longitude }
              : pickupLocation);
          const dDest =
            endCoords ||
            (calcData.drop_latitude != null && calcData.drop_longitude != null
              ? { lat: calcData.drop_latitude, lng: calcData.drop_longitude }
              : dropLocation);
          const providersList = await enrichProvidersWithGoogleDirections(
            rawProviders,
            pOrigin,
            dDest,
            distanceKm ?? calcData.actual_distance_km
          );
          const finalCalcData = {
            ...calcData,
            actual_distance_km: Number(Number(distanceKm ?? calcData.actual_distance_km ?? 0).toFixed(2)),
            nearby_providers: providersList,
          };
          calcCacheRef.current.set(calcKey, finalCalcData);
          setEstimate(finalCalcData);
          setNearbyProviders(providersList);
          setSelectedProviderIndex(0);
          toast.success(
            providersList.length > 0
              ? `Found ${providersList.length} nearby providers with approx pricing!`
              : 'Estimated cost calculated!'
          );
        } else {
          toast.error(res.data?.msg || 'Unable to calculate estimate');
        }
      } catch (err) {
        toast.error(err?.response?.data?.msg || 'Calculation failed. Please try again.');
      } finally {
        setCalculating(false);
      }
    };

    const cachedRoute = routeCacheRef.current.get(routeKey);
    if (cachedRoute) {
      if (cachedRoute.sLoc) setPickupCoords(cachedRoute.sLoc);
      if (cachedRoute.eLoc) setDropCoords(cachedRoute.eLoc);
      runApiCalculation(cachedRoute.km, cachedRoute.sLoc, cachedRoute.eLoc);
      return;
    }

    const DirectionsServiceCtor = routesLib?.DirectionsService || window.google?.maps?.DirectionsService;
    if (DirectionsServiceCtor) {
      const originInput =
        pickupCoords?.lat != null && pickupCoords?.lng != null
          ? new window.google.maps.LatLng(Number(pickupCoords.lat), Number(pickupCoords.lng))
          : pickupLocation;
      const destInput =
        dropCoords?.lat != null && dropCoords?.lng != null
          ? new window.google.maps.LatLng(Number(dropCoords.lat), Number(dropCoords.lng))
          : dropLocation;
      new DirectionsServiceCtor().route(
        {
          origin: originInput,
          destination: destInput,
          travelMode: window.google.maps.TravelMode.DRIVING,
          unitSystem: window.google.maps.UnitSystem.METRIC,
          avoidHighways: false,
          avoidTolls: false,
        },
        (result, status) => {
          if (status === 'OK' && result?.routes?.[0]?.legs?.[0]) {
            const leg = result.routes[0].legs[0];
            const km = leg.distance?.value != null ? leg.distance.value / 1000 : null;
            const sLoc = leg.start_location ? { lat: leg.start_location.lat(), lng: leg.start_location.lng() } : null;
            const eLoc = leg.end_location ? { lat: leg.end_location.lat(), lng: leg.end_location.lng() } : null;
            routeCacheRef.current.set(routeKey, { km, sLoc, eLoc });
            if (sLoc) setPickupCoords(sLoc);
            if (eLoc) setDropCoords(eLoc);
            runApiCalculation(km, sLoc, eLoc);
          } else {
            runApiCalculation(null, null, null);
          }
        }
      );
    } else {
      runApiCalculation(null, null, null);
    }
  };

  const selectedCategory = React.useMemo(
    () => serviceCategories.find((c) => String(c.id) === String(serviceCategoryId)) || null,
    [serviceCategories, serviceCategoryId]
  );

  const selectedProvider = React.useMemo(
    () => nearbyProviders[selectedProviderIndex] || null,
    [nearbyProviders, selectedProviderIndex]
  );

  // Manual Send to Lead with selected provider
  const handleSendToLead = async () => {
    if (!estimate) {
      toast.error('Please calculate first to view nearby providers.');
      return;
    }
    if (nearbyProviders.length > 0 && !selectedProvider) {
      toast.error('Please select a provider from the list.');
      return;
    }
    if (!customerName.trim() || !customerPhone.trim()) {
      toast.error('Please enter Customer Name and Phone Number to send lead.');
      return;
    }

    const dedupeKey = [
      customerPhone.trim(),
      (estimate.origin || pickupLocation).trim().toLowerCase(),
      (estimate.destination || dropLocation).trim().toLowerCase(),
      serviceCategoryId,
    ].join('|');

    if (lastSubmittedKeyRef.current === dedupeKey && leadCreated) {
      setLeadStatus('already_sent');
      toast('Lead already sent!', { icon: 'ℹ️' });
      return;
    }

    setSendingLead(true);
    try {
      const res = await websiteApi.post(endpoints.rsaSendToLead(), {
        name: customerName.trim(),
        phone: customerPhone.trim(),
        email: customerEmail.trim() || undefined,
        address: customerCity.trim() || undefined,
        vehicle_number: vehicleNumber.trim() || undefined,
        remark: remark.trim() || undefined,
        pickup_location: estimate.origin || pickupLocation,
        drop_location: estimate.destination || dropLocation,
        pickup_latitude: estimate.pickup_latitude ?? pickupCoords?.lat ?? undefined,
        pickup_longitude: estimate.pickup_longitude ?? pickupCoords?.lng ?? undefined,
        drop_latitude: estimate.drop_latitude ?? dropCoords?.lat ?? undefined,
        drop_longitude: estimate.drop_longitude ?? dropCoords?.lng ?? undefined,
        service_category_id: Number(serviceCategoryId),
        brand_id: brandId ? Number(brandId) : undefined,
        model_id: modelId ? Number(modelId) : undefined,
        vehicle_type_id: vehicleTypeId ? Number(vehicleTypeId) : undefined,
        break_event_id: breakEventId ? Number(breakEventId) : undefined,
        provider_id: selectedProvider?.provider_id ?? undefined,
        provider_to_pickup_distance: selectedProvider?.distance_from_pickup_km ?? 0,
        distance_km: estimate.actual_distance_km,
        drop_to_return_distance: selectedProvider?.drop_to_return_km ?? 0,
        total_distance: selectedProvider?.total_distance_km ?? estimate.actual_distance_km,
        base_cost: selectedProvider?.base_price ?? estimate.base_cost,
        base_km: selectedProvider?.base_km ?? estimate.base_km ?? 0,
        extra_km: selectedProvider?.extra_km ?? estimate.extra_km,
        rate_per_km: selectedProvider?.rate_per_km ?? estimate.rate_per_km,
        extra_distance_cost: selectedProvider?.extra_distance_cost ?? estimate.extra_distance_cost,
        subtotal: selectedProvider?.subtotal ?? estimate.subtotal,
        gst_percentage: estimate.gst_percentage,
        gst_amount: selectedProvider?.gst_amount ?? estimate.gst_amount,
        estimated_total: selectedProvider?.approx_total ?? estimate.estimated_total,
        provider_base_price: selectedProvider?.base_price ?? 0,
        provider_base_km: selectedProvider?.base_km ?? 0,
        provider_rate_per_additional_km: selectedProvider?.rate_per_km ?? 0,
        provider_extra_distance: selectedProvider?.extra_km ?? 0,
        provider_gst_amount: selectedProvider?.gst_amount ?? 0,
        provider_total_amount: selectedProvider?.approx_total ?? 0,
        provider_eta_min: selectedProvider?.eta_min ?? undefined,
      });

      if (res.data?.res === 'already_exists') {
        lastSubmittedKeyRef.current = dedupeKey;
        setLeadCreated(res.data.data);
        setLeadStatus('already_sent');
        toast('Lead already sent!', { icon: 'ℹ️' });
      } else if (res.data?.res === 'success') {
        lastSubmittedKeyRef.current = dedupeKey;
        setLeadCreated(res.data.data);
        setLeadStatus('created');
        toast.success(res.data.msg || 'Lead generated successfully!');
      } else {
        toast.error(res.data?.msg || 'Failed to submit lead.');
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || 'Error submitting lead.');
    } finally {
      setSendingLead(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        .hra-calc-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .hra-calc-layout {
            grid-template-columns: 1.25fr 1fr;
          }
        }
        .hra-calc-field {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 10px;
          background-color: #ffffff;
          padding: 10px 14px;
          font-size: 14px;
          color: #111827;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .hra-calc-field:focus {
          border-color: hsl(var(--primary));
          box-shadow: 0 0 0 3px rgba(4, 75, 144, 0.14);
        }
        .hra-calc-card {
          background-color: #ffffff;
          border-radius: 16px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
          overflow: hidden;
        }
        .hra-calc-card-header {
          padding: 14px 20px;
          color: #ffffff;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 16px;
        }
        .hra-provider-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 540px;
          overflow-y: auto;
          padding-right: 4px;
        }
        .hra-provider-card {
          width: 100%;
          text-align: left;
          border-radius: 14px;
          padding: 14px 16px;
          transition: all 0.2s ease;
          cursor: pointer;
          background-color: #ffffff;
        }
        .hra-cat-media-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
          margin-top: 16px;
        }
        @media (min-width: 640px) {
          .hra-cat-media-grid-2 {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .hra-cat-media-box {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e5e7eb;
          background-color: #111827;
          aspect-ratio: 16 / 9;
          position: relative;
        }
      `}</style>

      {/* Header Banner */}
      <section
        className="py-12 sm:py-16 text-white"
        style={{ background: 'linear-gradient(135deg, #071426 0%, #044b90 100%)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
            style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#fde68a' }}
          >
            <Calculator className="w-4 h-4" />
            <span>Nearby Partners &amp; Approx RSA Estimate</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            RSA Cost <span style={{ color: '#fbbf24' }}>Calculator</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base max-w-2xl mx-auto" style={{ color: '#dbeafe' }}>
            Enter your route and vehicle details to view up to 10 nearby service partners with live ETA and approx
            pricing, then select one to send your request.
          </p>
        </div>
      </section>

      {/* Main Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="hra-calc-layout">
          {/* Left Column: CRM-Style Sections */}
          <div className="space-y-6">
            {/* 1. Category Selection */}
            <div className="hra-calc-card">
              <div
                className="hra-calc-card-header"
                style={{ background: 'linear-gradient(135deg, #044b90 0%, #1e3a8a 100%)' }}
              >
                <Layers className="w-5 h-5" />
                <span>1. Category Selection</span>
              </div>
              <div className="p-5 sm:p-6">
                <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                  Select Service Category <span className="text-destructive">*</span>
                </label>
                <select
                  value={serviceCategoryId}
                  onChange={(e) => {
                    setServiceCategoryId(e.target.value);
                    setEstimate(null);
                    setNearbyProviders([]);
                    setSelectedProviderIndex(0);
                  }}
                  className="hra-calc-field"
                >
                  <option value="">-- Select Service Category --</option>
                  {serviceCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.title || cat.name}
                    </option>
                  ))}
                </select>

                {(() => {
                  const catImg = resolveMediaUrl(selectedCategory?.image_url || selectedCategory?.image);
                  const catVid = resolveMediaUrl(selectedCategory?.video_url || selectedCategory?.video);
                  if (!selectedCategory || (!catImg && !catVid)) return null;
                  return (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary">
                          {selectedCategory.title || selectedCategory.name}
                        </span>
                        {selectedCategory.category_type && (
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-primary">
                            {selectedCategory.category_type}
                          </span>
                        )}
                      </div>
                      <div className={`hra-cat-media-grid ${catImg && catVid ? 'hra-cat-media-grid-2' : ''}`}>
                        {catImg && (
                          <div className="hra-cat-media-box">
                            <img
                              src={catImg}
                              alt={selectedCategory.title || 'Service Category'}
                              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                          </div>
                        )}
                        {catVid && (
                          <div className="hra-cat-media-box">
                            <video
                              key={catVid}
                              src={catVid}
                              poster={catImg || undefined}
                              controls
                              autoPlay
                              muted
                              loop
                              playsInline
                              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* 2. Route Configuration */}
            <div className="hra-calc-card">
              <div
                className="hra-calc-card-header"
                style={{ background: 'linear-gradient(135deg, #059669 0%, #047857 100%)' }}
              >
                <MapPin className="w-5 h-5" />
                <span>2. Route Configuration</span>
              </div>
              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                <div>
                  <div
                    className="flex items-center justify-between gap-2 mb-2"
                    style={{ minHeight: '24px' }}
                  >
                    <label
                      className="text-xs sm:text-sm font-semibold text-gray-700"
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      Pickup Location <span className="text-destructive">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => detectCurrentLocation(true)}
                      className="text-xs font-semibold text-primary hover:text-destructive transition-colors shrink-0"
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      {locating ? 'Detecting...' : 'Use Current'}
                    </button>
                  </div>
                  <LocationInput
                    value={pickupLocation}
                    onChange={(val, coords) => {
                      setPickupLocation(val);
                      if (coords) setPickupCoords(coords);
                      setLocationAccuracyMsg('');
                      setEstimate(null);
                      setNearbyProviders([]);
                      setSelectedProviderIndex(0);
                    }}
                    placeholder={locating ? 'Detecting your location...' : 'Enter pickup location'}
                    icon={MapPin}
                  />
                  {locationAccuracyMsg && (
                    <p className="text-xs text-amber-600 mt-1.5 font-medium">{locationAccuracyMsg}</p>
                  )}
                </div>
                <div>
                  <div
                    className="flex items-center justify-between gap-2 mb-2"
                    style={{ minHeight: '24px' }}
                  >
                    <label
                      className="text-xs sm:text-sm font-semibold text-gray-700"
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      Drop Location <span className="text-destructive">*</span>
                    </label>
                  </div>
                  <LocationInput
                    value={dropLocation}
                    onChange={(val, coords) => {
                      setDropLocation(val);
                      if (coords) setDropCoords(coords);
                      setEstimate(null);
                      setNearbyProviders([]);
                      setSelectedProviderIndex(0);
                    }}
                    placeholder="Enter drop location"
                    icon={Navigation}
                  />
                </div>
              </div>
            </div>

            {/* 3. Vehicle Details */}
            <div className="hra-calc-card">
              <div
                className="hra-calc-card-header"
                style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}
              >
                <Car className="w-5 h-5" />
                <span>3. Vehicle Details</span>
              </div>
              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Vehicle Brand <span className="text-destructive">*</span>
                  </label>
                  <select
                    value={brandId}
                    onChange={(e) => handleBrandChange(e.target.value)}
                    className="hra-calc-field"
                  >
                    <option value="">-- Select Brand --</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name || b.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Vehicle Type <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={
                      vehicleTypes.find((vt) => String(vt.id) === String(vehicleTypeId))?.title ||
                      vehicleTypes.find((vt) => String(vt.id) === String(vehicleTypeId))?.name ||
                      'Auto-selected from Brand'
                    }
                    className="hra-calc-field"
                    style={{ backgroundColor: '#f3f4f6', color: '#374151', cursor: 'not-allowed' }}
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Vehicle Model
                  </label>
                  <select
                    value={modelId}
                    onChange={(e) => setModelId(e.target.value)}
                    disabled={!brandId}
                    className="hra-calc-field"
                  >
                    <option value="">{brandId ? '-- Select Model --' : 'Select Brand first'}</option>
                    {models.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name || m.title}
                      </option>
                    ))}
                  </select>
                </div>

                {breakEvents.length > 0 && (
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                      Break Event (Optional)
                    </label>
                    <select
                      value={breakEventId}
                      onChange={(e) => setBreakEventId(e.target.value)}
                      className="hra-calc-field"
                    >
                      <option value="">-- Select Break Event --</option>
                      {breakEvents.map((be) => (
                        <option key={be.id} value={be.id}>
                          {be.title || be.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* 4. Customer Details */}
            <div className="hra-calc-card">
              <div
                className="hra-calc-card-header"
                style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)' }}
              >
                <User className="w-5 h-5" />
                <span>4. Customer Details (For Lead / Callback)</span>
              </div>
              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Customer Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="hra-calc-field"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="10-digit Mobile"
                    className="hra-calc-field"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="hra-calc-field"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    placeholder="Enter city"
                    className="hra-calc-field"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                    placeholder="GJ 05 AB 1234"
                    className="hra-calc-field"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                    Remark (Optional)
                  </label>
                  <input
                    type="text"
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                    placeholder="Any additional details..."
                    className="hra-calc-field"
                  />
                </div>

                <div className="md:col-span-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCalculate}
                    disabled={calculating}
                    className="w-full py-3.5 px-6 rounded-xl text-white font-bold text-sm sm:text-base uppercase tracking-wide shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                    style={{ background: 'linear-gradient(135deg, #044b90 0%, #e61e26 100%)' }}
                  >
                    {calculating ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Finding Nearby Providers &amp; Pricing...</span>
                      </>
                    ) : (
                      <>
                        <Calculator className="w-5 h-5" />
                        <span>Calculate &amp; Find Nearby Providers</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Column: 10 Nearby Providers Card List + Approx Pricing + Send to Lead */}
          <div className="lg:sticky lg:top-24 space-y-5">
            <div className="hra-calc-card">
              <div
                className="hra-calc-card-header justify-between"
                style={{ background: 'linear-gradient(135deg, #111827 0%, #1f2937 100%)' }}
              >
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5" style={{ color: '#fbbf24' }} />
                  <span>Nearby Providers (Top 3)</span>
                </div>
                <span
                  className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                  style={{
                    backgroundColor: nearbyProviders.length > 0 ? '#059669' : '#374151',
                    color: '#ffffff',
                    fontSize: '11px',
                  }}
                >
                  {nearbyProviders.length > 0
                    ? `${nearbyProviders.length} Found`
                    : estimate
                      ? 'Estimate Ready'
                      : 'Waiting for input'}
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {!estimate ? (
                  <div className="text-center py-10 text-gray-500 text-sm space-y-2">
                    <Truck className="w-10 h-10 mx-auto text-gray-300" />
                    <p>
                      Fill in Service Category, Route &amp; Vehicle Details, then click{' '}
                      <strong>Calculate &amp; Find Nearby Providers</strong> to see the nearest 3 providers with ETA
                      and approx pricing.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Route Summary */}
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-gray-600 font-medium">Pickup → Drop Distance</span>
                      <span className="font-bold text-primary">{estimate.actual_distance_km} km</span>
                    </div>

                    {/* 10 Nearby Provider Cards */}
                    {nearbyProviders.length > 0 ? (
                      <div className="hra-provider-list">
                        {nearbyProviders.map((prov, idx) => {
                          const isSelected = idx === selectedProviderIndex;
                          const sym = prov.currency_symbol || currencySymbol;
                          return (
                            <button
                              key={`${prov.provider_id}-${idx}`}
                              type="button"
                              onClick={() => setSelectedProviderIndex(idx)}
                              className="hra-provider-card"
                              style={{
                                border: isSelected ? '2px solid #044b90' : '1px solid #e5e7eb',
                                backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
                                boxShadow: isSelected
                                  ? '0 8px 20px rgba(4, 75, 144, 0.14)'
                                  : '0 2px 8px rgba(15, 23, 42, 0.04)',
                              }}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <span
                                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                                      style={{
                                        backgroundColor: idx === 0 ? '#dcfce7' : '#f3f4f6',
                                        color: idx === 0 ? '#15803d' : '#374151',
                                        fontSize: '11px',
                                      }}
                                    >
                                      {idx === 0 ? 'Nearest · #1' : `#${idx + 1}`}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                                      <Clock className="w-3 h-3" />
                                      <span>ETA: {prov.eta_text}</span>
                                    </span>
                                  </div>
                                  <div className="font-bold text-sm sm:text-base text-gray-900 truncate">
                                    Hindustan Roadside Assistance
                                  </div>
                                  <div className="text-xs text-gray-500 mt-0.5">
                                    {prov.city}, {prov.state} · {prov.distance_from_pickup_km} km from pickup
                                  </div>
                                  <div className="inline-flex items-center gap-1 text-xs font-bold text-primary mt-1">
                                    <Phone className="w-3 h-3" />
                                    <span>{prov.phone || '9512245678'}</span>
                                  </div>
                                </div>

                                <div className="text-right shrink-0">
                                  <div className="text-xs text-gray-500">Approx Total</div>
                                  <div className="text-lg font-extrabold text-primary">
                                    {sym}
                                    {Number(prov.approx_total).toLocaleString('en-IN', {
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2,
                                    })}
                                  </div>
                                  <div className="text-gray-500" style={{ fontSize: '10px' }}>
                                    Inc. {prov.gst_percentage}% GST
                                  </div>
                                </div>
                              </div>

                              <div className="mt-2.5 pt-2.5 border-t border-gray-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
                                <span>
                                  Base: <strong>{sym}{prov.base_price}</strong> ({prov.base_km} km) · Extra:{' '}
                                  <strong>{sym}{prov.rate_per_km}/km</strong>
                                </span>
                                <span
                                  className="font-bold"
                                  style={{ color: isSelected ? '#044b90' : '#6b7280' }}
                                >
                                  {isSelected ? '✓ Selected' : 'Select'}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 space-y-1">
                        <div className="font-bold">No nearby providers found for coordinates</div>
                        <div className="text-xs">
                          Estimated CRM Approx Total:{' '}
                          <strong>
                            {estimate.currency_symbol || currencySymbol}
                            {Number(estimate.estimated_total).toLocaleString('en-IN')}
                          </strong>{' '}
                          (Inc. {estimate.gst_percentage}% GST). You can still submit a lead below.
                        </div>
                      </div>
                    )}

                    {/* Full Approx Cost Breakdown for Selected Provider */}
                    {(() => {
                      const activeSummary = selectedProvider
                        ? {
                            sym: selectedProvider.currency_symbol || currencySymbol,
                            providerDist: selectedProvider.distance_from_pickup_km,
                            pickupDropDist: selectedProvider.pickup_to_drop_km,
                            dropReturnDist: selectedProvider.drop_to_return_km,
                            totalDist: selectedProvider.total_distance_km,
                            baseKm: selectedProvider.base_km,
                            extraKm: selectedProvider.extra_km,
                            basePrice: selectedProvider.base_price,
                            ratePerKm: selectedProvider.rate_per_km,
                            baseCost: selectedProvider.base_price,
                            extraCost: selectedProvider.extra_distance_cost,
                            subtotal: selectedProvider.subtotal,
                            gstPct: selectedProvider.gst_percentage,
                            gstAmt: selectedProvider.gst_amount,
                            total: selectedProvider.approx_total,
                          }
                        : {
                            sym: estimate.currency_symbol || currencySymbol,
                            providerDist: null,
                            pickupDropDist: estimate.actual_distance_km,
                            dropReturnDist: null,
                            totalDist: estimate.actual_distance_km,
                            baseKm: estimate.base_km,
                            extraKm: estimate.extra_km,
                            basePrice: estimate.base_price,
                            ratePerKm: estimate.rate_per_km,
                            baseCost: estimate.base_cost,
                            extraCost: estimate.extra_distance_cost,
                            subtotal: estimate.subtotal,
                            gstPct: estimate.gst_percentage,
                            gstAmt: estimate.gst_amount,
                            total: estimate.estimated_total,
                          };

                      return (
                        <div className="space-y-4 pt-2 border-t border-gray-200">
                          <div>
                            <h6
                              className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5"
                              style={{ letterSpacing: '0.08em' }}
                            >
                              ROUTE BREAKDOWN
                            </h6>
                            <div
                              style={{
                                border: '1px solid #e5e7eb',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                backgroundColor: '#ffffff',
                              }}
                            >
                              {activeSummary.providerDist != null && (
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '12px 16px',
                                    borderBottom: '1px solid #e5e7eb',
                                    fontSize: '14px',
                                  }}
                                >
                                  <span style={{ color: '#4b5563' }}>Provider &rarr; Pickup</span>
                                  <span
                                    style={{
                                      backgroundColor: '#6366f1',
                                      color: '#ffffff',
                                      fontSize: '12px',
                                      fontWeight: 700,
                                      padding: '3px 12px',
                                      borderRadius: '9999px',
                                    }}
                                  >
                                    {Number(activeSummary.providerDist).toFixed(2)} km
                                  </span>
                                </div>
                              )}
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  padding: '12px 16px',
                                  borderBottom: '1px solid #e5e7eb',
                                  fontSize: '14px',
                                }}
                              >
                                <span style={{ color: '#4b5563' }}>Pickup &rarr; Drop</span>
                                <span
                                  style={{
                                    backgroundColor: '#ef4444',
                                    color: '#ffffff',
                                    fontSize: '12px',
                                    fontWeight: 700,
                                    padding: '3px 12px',
                                    borderRadius: '9999px',
                                  }}
                                >
                                  {Number(activeSummary.pickupDropDist).toFixed(2)} km
                                </span>
                              </div>
                              {activeSummary.dropReturnDist != null && (
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '12px 16px',
                                    borderBottom: '1px solid #e5e7eb',
                                    fontSize: '14px',
                                  }}
                                >
                                  <span style={{ color: '#4b5563' }}>Drop &rarr; Return</span>
                                  <span
                                    style={{
                                      backgroundColor: '#9ca3af',
                                      color: '#ffffff',
                                      fontSize: '12px',
                                      fontWeight: 700,
                                      padding: '3px 12px',
                                      borderRadius: '9999px',
                                    }}
                                  >
                                    {Number(activeSummary.dropReturnDist).toFixed(2)} km
                                  </span>
                                </div>
                              )}
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  padding: '12px 16px',
                                  backgroundColor: '#f3f4f6',
                                  fontSize: '14px',
                                  fontWeight: 700,
                                }}
                              >
                                <span style={{ color: '#374151' }}>Total Distance</span>
                                <span style={{ color: '#4f46e5' }}>{Number(activeSummary.totalDist).toFixed(2)} km</span>
                              </div>
                            </div>
                          </div>

                          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 space-y-1.5 text-xs sm:text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Base Distance Included</span>
                              <span className="font-semibold text-gray-900">{activeSummary.baseKm} km</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Extra Distance</span>
                              <span className="font-semibold text-gray-900">{activeSummary.extraKm} km</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="p-3 border border-gray-200 rounded-xl text-center bg-blue-50/50">
                              <div className="text-xs text-gray-500">Base Price</div>
                              <div className="text-lg font-extrabold text-gray-900">
                                {activeSummary.sym}
                                {Number(activeSummary.basePrice).toLocaleString('en-IN')}
                              </div>
                              <div className="text-gray-500" style={{ fontSize: '11px' }}>
                                Inc. {activeSummary.baseKm} km
                              </div>
                            </div>
                            <div className="p-3 border border-gray-200 rounded-xl text-center bg-amber-50/50">
                              <div className="text-xs text-gray-500">Extra Rate / KM</div>
                              <div className="text-lg font-extrabold text-gray-900">
                                {activeSummary.sym}
                                {activeSummary.ratePerKm}
                              </div>
                              <div className="text-gray-500" style={{ fontSize: '11px' }}>
                                After {activeSummary.baseKm} km
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2 text-sm border-t border-gray-200 pt-3">
                            <div className="flex justify-between text-gray-700">
                              <span>Base Charge</span>
                              <span className="font-semibold">
                                {activeSummary.sym}
                                {Number(activeSummary.baseCost).toLocaleString('en-IN', {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </span>
                            </div>
                            <div className="flex justify-between text-gray-700">
                              <span>
                                Extra Distance ({Number(activeSummary.extraKm).toFixed(2)} km × {activeSummary.sym}
                                {Number(activeSummary.ratePerKm).toFixed(2)})
                              </span>
                              <span className="font-semibold">
                                {activeSummary.sym}
                                {Number(activeSummary.extraCost).toLocaleString('en-IN', {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </span>
                            </div>
                            <div className="flex justify-between text-gray-700">
                              <span>Subtotal</span>
                              <span className="font-semibold">
                                {activeSummary.sym}
                                {Number(activeSummary.subtotal).toLocaleString('en-IN', {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </span>
                            </div>
                            <div className="flex justify-between text-gray-700">
                              <span>GST ({activeSummary.gstPct}%)</span>
                              <span className="font-semibold">
                                {activeSummary.sym}
                                {Number(activeSummary.gstAmt).toLocaleString('en-IN', {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </span>
                            </div>
                          </div>

                          <div
                            className="p-4 rounded-2xl text-center text-white shadow-md"
                            style={{ background: 'linear-gradient(135deg, #059669 0%, #047857 100%)' }}
                          >
                            <div className="text-xs uppercase tracking-wider opacity-90">
                              Estimated Total Cost (Approx.)
                            </div>
                            <div className="text-3xl font-black mt-1">
                              {activeSummary.sym}
                              {Number(activeSummary.total).toLocaleString('en-IN', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </div>
                            <div className="text-xs opacity-80 mt-1">
                              *Final amount may vary based on exact route &amp; on-site conditions
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Lead Status Banner */}
                    {leadCreated && (
                      <div
                        className={`border rounded-xl p-4 text-center space-y-1 ${
                          leadStatus === 'already_sent'
                            ? 'bg-amber-50 border-amber-200'
                            : 'bg-green-50 border-green-200'
                        }`}
                      >
                        <div
                          className={`inline-flex items-center gap-1.5 font-bold text-sm ${
                            leadStatus === 'already_sent' ? 'text-amber-700' : 'text-green-700'
                          }`}
                        >
                          <CheckCircle2 className="w-5 h-5" />
                          <span>
                            {leadStatus === 'already_sent' ? 'Lead Already Sent!' : 'Lead Sent Successfully!'}
                          </span>
                        </div>
                        <p
                          className={`text-xs ${
                            leadStatus === 'already_sent' ? 'text-amber-800' : 'text-green-800'
                          }`}
                        >
                          Reference ID: <strong>{leadCreated.complaint_id}</strong>
                        </p>
                      </div>
                    )}

                    {/* Manual Send to Lead Button */}
                    <button
                      type="button"
                      onClick={handleSendToLead}
                      disabled={sendingLead}
                      className="w-full py-3.5 px-5 rounded-xl bg-destructive hover:bg-red-700 text-white font-bold text-sm sm:text-base shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {sendingLead ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Sending to Lead...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>
                            {selectedProvider
                              ? `Send Lead (Hindustan Roadside Assistance · #${selectedProvider.rank})`
                              : 'Send to Lead'}
                          </span>
                        </>
                      )}
                    </button>
                  </>
                )}

                {/* 24/7 Helpline */}
                <div className="pt-3 border-t border-gray-200 flex items-center justify-between text-xs text-gray-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-primary" />
                    <span>24/7 Emergency Support</span>
                  </span>
                  <a href="tel:18002121833" className="font-bold text-primary inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    <span>1800 212 1833</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CostCulator() {
  return (
    <>
      <Head
        title="Hindustan Assistance - RSA Calculator"
        description="Calculate estimated roadside assistance and towing charges and view 10 nearby service partners with ETA and approx pricing."
      />
      <APIProvider apiKey={CRM_GOOGLE_MAPS_KEY} libraries={['places', 'geocoding', 'routes']}>
        <CalculatorContent />
      </APIProvider>
    </>
  );
}
