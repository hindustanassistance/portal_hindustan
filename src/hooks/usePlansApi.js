import React from 'react';
import { websiteApi, endpoints } from '../api/client';
import { asList } from '../utils/helpers';

export function usePlansApi() {
  const [e, t] = React.useState([]),
    [s, i] = React.useState([]),
    [o, l] = React.useState([]),
    [u, p] = React.useState(null),
    [f, m] = React.useState([]),
    [modelsList, setModelsList] = React.useState([]),
    [y, j] = React.useState(null),
    [b, S] = React.useState({
      categories: !1,
      brands: !1,
      models: !1,
      plans: !1,
      plan: !1
    }),
    [E, R] = React.useState(null),
    _ = async () => {
      S(D => ({
        ...D,
        categories: !0
      })), R(null);
      try {
        const D = await websiteApi.get(endpoints.categories());
        t(asList(D.data));
      } catch (D) {
        R(D);
      } finally {
        S(D => ({
          ...D,
          categories: !1
        }));
      }
    },
    A = async () => {
      S(D => ({
        ...D,
        brands: !0
      })), R(null);
      try {
        const D = await websiteApi.get(endpoints.brands());
        i(asList(D.data));
      } catch (D) {
        R(D);
      } finally {
        S(D => ({
          ...D,
          brands: !1
        }));
      }
    },
    N = async () => {
      S(D => ({
        ...D,
        plans: !0
      })), R(null);
      try {
        const D = await websiteApi.get(endpoints.plans());
        l(asList(D.data));
      } catch (D) {
        R(D);
      } finally {
        S(D => ({
          ...D,
          plans: !1
        }));
      }
    },
    k = async D => {
      if (!D) return p(null);
      S(F => ({
        ...F,
        plan: !0
      })), R(null);
      try {
        const F = await websiteApi.get(endpoints.planDetail(D));
        p(F.data?.data ?? F.data);
      } catch (F) {
        R(F);
      } finally {
        S(F => ({
          ...F,
          plan: !1
        }));
      }
    },
    T = async D => {
      if (!D) return m([]);
      S(F => ({
        ...F,
        plans: !0
      })), R(null);
      try {
        const F = await websiteApi.get(endpoints.brandPlans(D));
        m(asList(F.data));
      } catch (F) {
        R(F);
      } finally {
        S(F => ({
          ...F,
          plans: !1
        }));
      }
    },
    P = async (D, F) => {
      if (!D || !F) return j(null);
      S(V => ({
        ...V,
        plan: !0
      })), R(null);
      try {
        const V = await websiteApi.get(endpoints.brandPlanDetail(D, F));
        j(V.data?.data ?? V.data);
      } catch (V) {
        R(V);
      } finally {
        S(V => ({
          ...V,
          plan: !1
        }));
      }
    };
  return React.useEffect(() => {
    _(), A(), N();
  }, []), {
    categories: e,
    brands: s,
    plans: o,
    planDetail: u,
    brandPlans: f,
    brandPlanDetail: y,
    loading: b,
    error: E,
    fetchPlanDetail: k,
    fetchBrandPlanDetail: P,
    fetchBrandPlans: T,
    models: modelsList,
    fetchBrandModels: async (brandId) => {
      if (!brandId) return setModelsList([]);
      S(prev => ({ ...prev, models: !0 })), R(null);
      try {
        const res = await websiteApi.get(endpoints.models(brandId));
        setModelsList(asList(res.data));
      } catch (err) {
        R(err);
        setModelsList([]);
      } finally {
        S(prev => ({ ...prev, models: !1 }));
      }
    }
  };
}