import React from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { websiteApi, endpoints } from '../api/client';
import { usePlansApi } from '../hooks/usePlansApi';
import { asList } from '../utils/helpers';
import Head from '../components/Head';

function SearchableDropdown({
  label,
  required,
  placeholder,
  searchPlaceholder,
  options,
  value,
  onChange,
  disabled,
  loading,
}) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    const onDocClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => String(opt.label || '').toLowerCase().includes(q));
  }, [options, search]);

  const selectedOption = options.find((o) => String(o.id) === String(value?.id ?? value));

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl shadow-sm text-left text-sm transition-colors ${
          disabled ? 'opacity-60 cursor-not-allowed bg-gray-50' : 'hover:border-gray-300 cursor-pointer'
        }`}
      >
        <span className={`truncate ${selectedOption ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
          {loading ? 'Loading...' : selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-xl shadow-xl z-40 overflow-hidden"
        >
          <div className="p-2 border-b border-gray-100">
            <div className="flex items-center px-3 py-2 border border-gray-200 rounded-lg bg-gray-50">
              <Search className="w-3.5 h-3.5 text-gray-400 mr-2 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                autoFocus
                className="w-full text-sm bg-transparent text-gray-800 focus:outline-none"
              />
            </div>
          </div>
          <div style={{ maxHeight: '220px', overflowY: 'auto' }}>
            <button
              type="button"
              onClick={() => {
                onChange(null);
                setOpen(false);
                setSearch('');
              }}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-500 hover:bg-gray-50 border-b border-gray-100"
            >
              {placeholder}
            </button>
            {filtered.length > 0 ? (
              filtered.map((opt) => {
                const isSelected = String(opt.id) === String(selectedOption?.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onChange(opt.raw);
                      setOpen(false);
                      setSearch('');
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors border-b border-gray-100 last:border-b-0 ${
                      isSelected ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })
            ) : (
              <div className="py-4 text-center text-xs text-gray-500">No results found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const Plans = () => {
  const navigate = useNavigate();
  const { brands, brandPlans, loading, error, fetchBrandPlans } = usePlansApi();

  const [selectedBrand, setSelectedBrand] = React.useState(null);
  const [models, setModels] = React.useState([]);
  const [modelsLoading, setModelsLoading] = React.useState(false);
  const [selectedModel, setSelectedModel] = React.useState(null);
  const [planDetailsMap, setPlanDetailsMap] = React.useState({});
  const [selectedPriceIdxMap, setSelectedPriceIdxMap] = React.useState({});
  const [detailsLoading, setDetailsLoading] = React.useState(false);

  const brandOptions = React.useMemo(
    () =>
      (brands || []).map((b) => ({
        id: b.id ?? b.pk ?? b.slug,
        label: b.name || b.title || b.label || 'Brand',
        raw: b,
      })),
    [brands]
  );

  // Auto-select first brand once brands load
  React.useEffect(() => {
    if (!selectedBrand && brands.length > 0) {
      setSelectedBrand(brands[0]);
    }
  }, [brands, selectedBrand]);

  // Fetch plans + models whenever brand changes
  React.useEffect(() => {
    if (!selectedBrand) {
      setModels([]);
      setSelectedModel(null);
      setPlanDetailsMap({});
      return;
    }

    const brandId = selectedBrand.id ?? selectedBrand.pk;
    fetchBrandPlans(brandId);
    setSelectedModel(null);
    setSelectedPriceIdxMap({});

    let active = true;
    const inlineModels = selectedBrand.models || selectedBrand.vehicle_models || [];
    if (Array.isArray(inlineModels) && inlineModels.length > 0) {
      setModels(inlineModels);
      setSelectedModel(inlineModels[0]);
      return;
    }

    setModelsLoading(true);
    (async () => {
      let list = [];
      try {
        const res = await websiteApi.get(endpoints.models(brandId));
        list = asList(res.data);
      } catch {
        list = [];
      }
      if (!active) return;
      setModels(list);
      setSelectedModel(list[0] || null);
      setModelsLoading(false);
    })();

    return () => {
      active = false;
    };
  }, [selectedBrand]);

  // Fetch dynamic General Conditions from CRM Website Settings
  const [generalConditionsItems, setGeneralConditionsItems] = React.useState([]);
  const [generalConditionsHtml, setGeneralConditionsHtml] = React.useState('');
  const [generalConditionsLoading, setGeneralConditionsLoading] = React.useState(true);
  const [generalConditionsError, setGeneralConditionsError] = React.useState(false);
  React.useEffect(() => {
    let active = true;
    setGeneralConditionsLoading(true);
    setGeneralConditionsError(false);
    websiteApi
      .get(endpoints.plansGeneralConditions())
      .then((res) => {
        if (!active) return;
        const payload = res.data?.data ?? res.data;
        const items = Array.isArray(payload?.items)
          ? payload.items
          : Array.isArray(payload)
            ? payload
            : [];
        const html = payload?.content || payload?.html || '';
        setGeneralConditionsItems(items);
        setGeneralConditionsHtml(typeof html === 'string' && html.trim() !== '' ? html : '');
      })
      .catch(() => {
        if (!active) return;
        setGeneralConditionsItems([]);
        setGeneralConditionsHtml('');
        setGeneralConditionsError(true);
      })
      .finally(() => {
        if (active) setGeneralConditionsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Fetch full details (prices & covered items) for each brand plan if not already included
  React.useEffect(() => {
    if (!selectedBrand || !Array.isArray(brandPlans) || brandPlans.length === 0) {
      setPlanDetailsMap({});
      return;
    }

    let active = true;
    const brandId = selectedBrand.id ?? selectedBrand.pk;
    setDetailsLoading(true);

    Promise.allSettled(
      brandPlans.map(async (bp) => {
        const bpId = bp.id ?? bp.pk;
        const hasPrices = Array.isArray(bp.effective_prices || bp.prices || bp.pricingPlans) && (bp.effective_prices || bp.prices || bp.pricingPlans).length > 0;
        const hasCovered = Array.isArray(bp.covered || bp.plan?.covered || bp.plan?.covereds);
        if (hasPrices && hasCovered) {
          return { bpId, detail: bp };
        }
        const res = await websiteApi.get(endpoints.brandPlanDetail(brandId, bpId));
        return { bpId, detail: res.data?.data ?? res.data ?? bp };
      })
    ).then((results) => {
      if (!active) return;
      const nextMap = {};
      results.forEach((r) => {
        if (r.status === 'fulfilled' && r.value) {
          nextMap[r.value.bpId] = r.value.detail;
        }
      });
      setPlanDetailsMap(nextMap);
      setDetailsLoading(false);
    });

    return () => {
      active = false;
    };
  }, [selectedBrand, brandPlans]);

  const modelOptions = React.useMemo(
    () =>
      (models || []).map((m, idx) => ({
        id: m.id ?? m.pk ?? m.slug ?? `model-${idx}`,
        label: m.name || m.title || m.model_name || m.label || String(m),
        raw: m,
      })),
    [models]
  );

  const brandName = selectedBrand?.name || selectedBrand?.title || '';

  return (
    <>
      <Head title="Hindustan Assistance - Plans" description="Choose your plan" />
      <div className="min-h-screen bg-gray-50 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mb-2">Choose Your Plan</h1>
            <p className="text-sm sm:text-base text-gray-500">
              Explore our premium insurance plans tailored for your peace of mind
            </p>
          </div>

          {/* Searchable Vehicle Brand & Model Selectors */}
          <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            <SearchableDropdown
              label="Select Vehicle Brand"
              required
              placeholder="-- Choose Brand --"
              searchPlaceholder="Search brand..."
              options={brandOptions}
              value={selectedBrand ? { id: selectedBrand.id ?? selectedBrand.pk ?? selectedBrand.slug } : null}
              onChange={(b) => setSelectedBrand(b)}
              loading={loading.brands}
            />
            <SearchableDropdown
              label="Select Vehicle Model"
              required
              placeholder={selectedBrand ? '-- Choose Model --' : 'Select brand first'}
              searchPlaceholder="Search model..."
              options={modelOptions}
              value={selectedModel ? { id: selectedModel.id ?? selectedModel.pk ?? selectedModel.slug } : null}
              onChange={(m) => setSelectedModel(m)}
              disabled={!selectedBrand}
              loading={modelsLoading}
            />
          </div>

          {error && (
            <div className="max-w-2xl mx-auto mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center">
              API error: {error.message || JSON.stringify(error)}
            </div>
          )}

          {/* Plan Cards Grid */}
          {!selectedBrand ? (
            <div className="text-center py-12 text-gray-500 text-sm">
              Please select a vehicle brand to view available RSA plans.
            </div>
          ) : loading.plans || detailsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 animate-pulse space-y-4">
                  <div className="h-6 w-2/3 bg-gray-200 rounded mx-auto" />
                  <div className="h-5 w-1/2 bg-gray-100 rounded-full mx-auto" />
                  <div className="h-10 w-1/3 bg-gray-200 rounded mx-auto mt-4" />
                  <div className="h-9 w-2/3 bg-gray-100 rounded mx-auto" />
                  <div className="space-y-2 pt-4">
                    <div className="h-4 bg-gray-100 rounded" />
                    <div className="h-4 bg-gray-100 rounded" />
                    <div className="h-4 bg-gray-100 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : brandPlans.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-200 text-gray-500 text-sm mb-12">
              No plans available for {brandName}.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-stretch">
              {brandPlans.map((bp) => {
                const bpId = bp.id ?? bp.pk;
                const detail = planDetailsMap[bpId] || bp;
                const planTitle =
                  detail.plan?.title ||
                  detail.plan?.name ||
                  bp.plan?.title ||
                  bp.plan?.name ||
                  detail.title ||
                  'RSA Plan';

                const prices =
                  detail.effective_prices ||
                  detail.pricingPlans ||
                  detail.prices ||
                  detail.plan_prices ||
                  detail.plan?.prices ||
                  [];

                const covered =
                  detail.covered ||
                  detail.covereds ||
                  detail.coveredPlans ||
                  detail.plan?.covered ||
                  detail.plan?.covereds ||
                  detail.plan?.coveredPlans ||
                  [];

                const priceIdx = selectedPriceIdxMap[bpId] ?? 0;
                const activePrice = prices[priceIdx] || prices[0] || {};
                const priceAmount = activePrice.price ?? activePrice.amount ?? activePrice.cost ?? '—';

                return (
                  <div
                    key={bpId}
                    className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all flex flex-col overflow-hidden"
                  >
                    {/* Card Header */}
                    <div className="p-6 text-center border-b border-gray-100" style={{ background: '#f8fafc' }}>
                      <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 uppercase mb-2">{planTitle}</h2>
                      {brandName && (
                        <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase bg-indigo-100 text-indigo-600 mb-2">
                          {brandName}
                        </span>
                      )}
                      <p className="text-xs text-gray-600 font-medium">
                        {brandName ? `${brandName.split(' ')[0]} Roadside Assistance` : 'Roadside Assistance'}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">Plans &amp; Pricing</p>
                    </div>

                    {/* Price & Duration Selector */}
                    <div className="p-6 text-center border-b border-gray-100">
                      <div className="text-3xl sm:text-4xl font-extrabold text-indigo-600 mb-3">
                        <span className="text-lg align-top mr-0.5">₹</span>
                        {priceAmount}
                      </div>

                      {prices.length > 0 && (
                        <select
                          value={priceIdx}
                          onChange={(e) =>
                            setSelectedPriceIdxMap((prev) => ({
                              ...prev,
                              [bpId]: Number(e.target.value),
                            }))
                          }
                          className="mx-auto px-3 py-1.5 text-xs sm:text-sm border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                        >
                          {prices.map((pr, idx) => {
                            const dur =
                              pr.duration_display ??
                              pr.duration_label ??
                              pr.duration ??
                              (pr.duration_years ? `${pr.duration_years} Year(s)` : `Option ${idx + 1}`);
                            const amt = pr.price ?? pr.amount ?? pr.cost ?? '—';
                            return (
                              <option key={idx} value={idx}>
                                {dur} - ₹{amt}
                              </option>
                            );
                          })}
                        </select>
                      )}
                    </div>

                    {/* Coverage Features */}
                    <div className="p-5 flex-1 space-y-2.5">
                      {covered.length > 0 ? (
                        covered.map((cov, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-3 text-xs sm:text-sm py-1.5 border-b border-gray-50 last:border-b-0"
                          >
                            <span className="text-gray-700 font-medium">{cov.plan_name || cov.name || cov.title}</span>
                            <span className="inline-flex items-center gap-1 text-destructive font-semibold shrink-0">
                              <Check className="w-3.5 h-3.5" />
                              <span>{cov.covered || cov.value || 'Covered'}</span>
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-gray-400 text-center py-4">Comprehensive 24/7 RSA coverage</p>
                      )}
                    </div>

                    {/* Buy Button */}
                    <div className="p-5 pt-0">
                      <button
                        type="button"
                        onClick={() => {
                          const brandId = selectedBrand.id ?? selectedBrand.pk;
                          const modelParam = selectedModel
                            ? `&model=${encodeURIComponent(selectedModel.name || selectedModel.title || selectedModel.model_name || '')}`
                            : '';
                          navigate(`/checkout?brandId=${brandId}&planId=${encodeURIComponent(bpId)}&priceIdx=${priceIdx}${modelParam}`);
                        }}
                        className="w-full bg-primary hover:bg-blue-800 text-white py-3 rounded-xl font-semibold text-sm transition-colors shadow"
                      >
                        Buy / Checkout
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* General Conditions */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <style>{`
              .hra-gc-list {
                list-style: none;
                padding: 0;
                margin: 0;
                display: flex;
                flex-direction: column;
                gap: 24px;
                color: #1f2937;
                font-size: 14px;
              }
              .hra-gc-item {
                border-left: 4px solid hsl(var(--destructive));
                padding-left: 16px;
              }
              .hra-gc-item h4 {
                font-weight: 600;
                font-size: 16px;
                line-height: 1.45;
                color: #111827;
                margin: 0;
              }
              .hra-gc-item p {
                margin-top: 6px;
                color: #4b5563;
                line-height: 1.65;
                font-size: 14px;
              }
              .hra-gc-ul {
                list-style-type: disc;
                padding-left: 20px;
                margin-top: 8px;
                color: #4b5563;
                display: flex;
                flex-direction: column;
                gap: 5px;
              }
              .hra-gc-roman {
                list-style-type: lower-roman;
                padding-left: 22px;
                margin-top: 8px;
                color: #4b5563;
                display: flex;
                flex-direction: column;
                gap: 8px;
              }
              .hra-gc-table-wrap {
                padding: 12px 0 4px;
                overflow-x: auto;
              }
              .hra-gc-table {
                width: 100%;
                border-collapse: collapse;
                border: 1px solid #d1d5db;
                font-size: 14px;
              }
              .hra-gc-table thead tr {
                background-color: hsl(var(--primary));
                color: #ffffff;
              }
              .hra-gc-table th {
                padding: 12px 14px;
                font-weight: 600;
              }
              .hra-gc-table td {
                padding: 12px 14px;
                border-top: 1px solid #d1d5db;
                color: #1f2937;
                background-color: #ffffff;
              }
              .hra-gc-html h3,
              .hra-gc-html h4 {
                font-weight: 600;
                font-size: 16px;
                color: #111827;
                border-left: 4px solid hsl(var(--destructive));
                padding-left: 16px;
                margin: 24px 0 6px;
              }
              .hra-gc-html h3:first-child,
              .hra-gc-html h4:first-child {
                margin-top: 0;
              }
              .hra-gc-html p {
                color: #4b5563;
                font-size: 14px;
                line-height: 1.65;
                padding-left: 20px;
                margin: 4px 0 10px;
              }
              .hra-gc-html ul {
                list-style-type: disc;
                padding-left: 40px;
                color: #4b5563;
                font-size: 14px;
                margin: 8px 0 14px;
              }
              .hra-gc-html ol {
                list-style-type: lower-roman;
                padding-left: 40px;
                color: #4b5563;
                font-size: 14px;
                margin: 8px 0 14px;
              }
              .hra-gc-html li {
                margin-bottom: 5px;
                line-height: 1.6;
              }
              .hra-gc-html table {
                width: 100%;
                border-collapse: collapse;
                border: 1px solid #d1d5db;
                font-size: 14px;
                margin: 12px 0;
              }
              .hra-gc-html thead tr {
                background-color: hsl(var(--primary));
                color: #ffffff;
              }
              .hra-gc-html th,
              .hra-gc-html td {
                padding: 12px 14px;
                border-top: 1px solid #d1d5db;
                text-align: left;
              }
              .hra-gc-html th:last-child,
              .hra-gc-html td:last-child {
                text-align: right;
              }
            `}</style>
            <div className="bg-destructive text-white p-6">
              <h3 className="text-xl font-bold">General Conditions</h3>
            </div>
            <div className="p-4 sm:p-6">
              {generalConditionsLoading ? (
                <div className="space-y-4 animate-pulse">
                  {[0, 1, 2, 3].map((sk) => (
                    <div key={sk} className="border-l-4 border-gray-200 pl-4 space-y-2">
                      <div className="h-4 w-56 bg-gray-200 rounded" />
                      <div className="h-3 w-full bg-gray-100 rounded" />
                    </div>
                  ))}
                </div>
              ) : generalConditionsItems.length > 0 ? (
                <ol className="hra-gc-list">
                  {generalConditionsItems.map((cond, cIdx) => {
                    const renderSubItem = (subText) => {
                      const str = String(subText || '');
                      const colonIdx = str.indexOf(':');
                      if (colonIdx > 0 && colonIdx < 40) {
                        const prefix = str.slice(0, colonIdx).trim();
                        const rest = str.slice(colonIdx + 1).trim();
                        if (prefix && rest) {
                          return (
                            <>
                              <span className="font-semibold text-gray-800 block">{prefix}</span>
                              {rest}
                            </>
                          );
                        }
                      }
                      return str;
                    };
                    const apiRefundRows =
                      (Array.isArray(cond.refund_rows) && cond.refund_rows.length > 0 && cond.refund_rows) ||
                      (Array.isArray(cond.table_rows) && cond.table_rows.length > 0 && cond.table_rows) ||
                      (Array.isArray(cond.rows) && cond.rows.length > 0 && cond.rows) ||
                      (Array.isArray(cond.table) && cond.table.length > 0 && cond.table) ||
                      [];
                    const shouldShowRefundTable =
                      Boolean(cond.show_refund_table) ||
                      apiRefundRows.length > 0 ||
                      /as per the table below/i.test(`${cond.content || ''} ${(cond.items || []).join(' ')}`);
                    const refundRows =
                      apiRefundRows.length > 0
                        ? apiRefundRows
                        : [
                            { period: 'Above 40% of the total program period', rate: '100%' },
                            { period: 'Above 30% up to 40% of the total program period', rate: '75%' },
                            { period: 'Above 20% up to 30% of total program period', rate: '60%' },
                            { period: 'Program start date up to 20% of program period', rate: '50%' },
                          ];
                    return (
                      <li key={cIdx} className="hra-gc-item">
                        {cond.title && <h4>{cond.title}</h4>}
                        {cond.content && <p>{cond.content}</p>}
                        {Array.isArray(cond.items) && cond.items.length > 0 && (
                          cond.list_style === 'roman' || cond.list_style === 'lower-roman' ? (
                            <ol className="hra-gc-roman">
                              {cond.items.map((sub, sIdx) => (
                                <li key={sIdx}>{renderSubItem(sub)}</li>
                              ))}
                            </ol>
                          ) : (
                            <ul className="hra-gc-ul">
                              {cond.items.map((sub, sIdx) => (
                                <li key={sIdx}>{renderSubItem(sub)}</li>
                              ))}
                            </ul>
                          )
                        )}
                        {shouldShowRefundTable && (
                          <div className="hra-gc-table-wrap">
                            <table className="hra-gc-table">
                              <thead>
                                <tr>
                                  <th style={{ textAlign: 'left' }}>
                                    How much Program Period Expired, as on date of Cancellation request
                                  </th>
                                  <th style={{ textAlign: 'right' }}>
                                    Rate of Subscription Fee Retained by Company
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {refundRows.map((rRow, rIdx) => (
                                  <tr key={rIdx}>
                                    <td>{rRow.period || rRow.label || rRow.duration}</td>
                                    <td style={{ textAlign: 'right' }}>{rRow.rate || rRow.percentage || rRow.value}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              ) : generalConditionsHtml ? (
                <div
                  className="hra-gc-html"
                  dangerouslySetInnerHTML={{ __html: generalConditionsHtml }}
                />
              ) : generalConditionsError ? (
                <p className="text-sm text-gray-500">Unable to load general conditions right now.</p>
              ) : (
                <p className="text-sm text-gray-500">No general conditions configured.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Plans;
