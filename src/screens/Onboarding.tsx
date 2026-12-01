import { useEffect, useMemo, useState } from 'react'
import { COOK_SPEEDS } from '../data/cookSpeed'
import { COUNTRY_LIST, COUNTRIES } from '../data/countries'
import { DIETS } from '../data/diets'
import { MENU_THEMES, worldFocusLabel } from '../data/menuThemes'
import { PRICE_TIERS, suggestedBudget, tierById } from '../data/priceTiers'
import { allPantryCandidates } from '../data/recipes'
import { chainById, chainsForCountry, coordsFromPostal, storesInRadius } from '../data/stores'
import { formatMoney } from '../domain/pricing'
import { t } from '../i18n/fr'
import { useApp } from '../state/AppState'

const CUISINES = ['française', 'italienne', 'asiatique', 'maghrebine', 'indienne', 'mexicane', 'healthy', 'belge', 'suisse']
const EXCLUSIONS = ['viande', 'poisson', 'porc']
const ALLERGENS = ['gluten', 'lait', 'oeuf', 'fruits à coque', 'arachide', 'soja', 'sesame', 'crustaces']
const PEOPLE_PRESETS = [1, 2, 3, 4, 5, 6]

export function Onboarding() {
  const { prefs, setPrefs, generate } = useApp()
  const [step, setStep] = useState(0)
  const [cityHint, setCityHint] = useState('')
  const [geoMsg, setGeoMsg] = useState<string | null>(null)
  const [geoBusy, setGeoBusy] = useState(false)
  const [secureCtx, setSecureCtx] = useState(true)
  const i18n = t()

  useEffect(() => {
    setSecureCtx(typeof window !== 'undefined' ? window.isSecureContext : true)
  }, [])

  const chains = chainsForCountry(prefs.country)
  const postalOrigin = useMemo(() => coordsFromPostal(prefs.postalCode), [prefs.postalCode])
  const stores = useMemo(
    () => storesInRadius(prefs.country, prefs.chainId, prefs.postalCode, prefs.radiusKm),
    [prefs.country, prefs.chainId, prefs.postalCode, prefs.radiusKm],
  )

  // Ne jamais garder un magasin hors rayon / autre région (ex. Paris après CP 30210)
  useEffect(() => {
    if (!prefs.storeId) return
    if (!stores.some((s) => s.id === prefs.storeId)) {
      setPrefs((p) => ({ ...p, storeId: null }))
    }
  }, [stores, prefs.storeId, setPrefs])

  const pantry = useMemo(() => allPantryCandidates(prefs.country), [prefs.country])
  const chain = chainById(prefs.chainId)
  const geoAllowed = secureCtx && typeof navigator !== 'undefined' && !!navigator.geolocation

  const toggle = (
    key: 'cuisines' | 'diets' | 'exclusions' | 'allergens' | 'pantryIds',
    value: string,
  ) => {
    setPrefs((p) => {
      const arr = p[key] ?? []
      let next = arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value]
      // Cohérence : vegan ⇒ végétarien ; végétarien/vegan incompatibles avec pescetarien
      if (key === 'diets') {
        if (value === 'vegan' && next.includes('vegan')) {
          if (!next.includes('vegetarien')) next = [...next, 'vegetarien']
          next = next.filter((x) => x !== 'pescetarien')
        }
        if (value === 'vegetarien' && !next.includes('vegetarien')) {
          next = next.filter((x) => x !== 'vegan')
        }
        if (value === 'vegetarien' && next.includes('vegetarien')) {
          next = next.filter((x) => x !== 'pescetarien')
        }
        if (value === 'pescetarien' && next.includes('pescetarien')) {
          next = next.filter((x) => x !== 'vegetarien' && x !== 'vegan')
        }
      }
      return { ...p, [key]: next }
    })
  }

  const focusPostal = () => {
    window.requestAnimationFrame(() => {
      document.getElementById('hebdo-postal')?.focus()
    })
  }

  const useGeo = () => {
    setGeoMsg(null)
    if (!window.isSecureContext) {
      setGeoMsg(i18n.onboarding.geolocUnavailable)
      focusPostal()
      return
    }
    if (!navigator.geolocation) {
      setGeoMsg(i18n.onboarding.geolocUnavailableApi)
      focusPostal()
      return
    }
    setGeoBusy(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const list = storesInRadius(
          prefs.country,
          prefs.chainId,
          prefs.postalCode,
          prefs.radiusKm,
          pos.coords.latitude,
          pos.coords.longitude,
        )
        if (list[0]) {
          setPrefs((p) => ({
            ...p,
            storeId: list[0].id,
            postalCode: list[0].postalCode,
          }))
          setCityHint(list[0].city)
          setGeoMsg(i18n.onboarding.geolocOk)
        } else {
          setGeoMsg(
            'Position OK, mais aucun magasin de cette enseigne dans le rayon — élargis les km ou change d’enseigne, ou garde ton code postal.',
          )
          focusPostal()
        }
        setGeoBusy(false)
      },
      (err) => {
        setGeoBusy(false)
        if (err.code === err.PERMISSION_DENIED) setGeoMsg(i18n.onboarding.geolocDenied)
        else if (err.code === err.TIMEOUT) setGeoMsg(i18n.onboarding.geolocTimeout)
        else if (err.code === err.POSITION_UNAVAILABLE) setGeoMsg(i18n.onboarding.geolocError)
        else setGeoMsg(i18n.onboarding.geolocError)
        focusPostal()
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 60_000 },
    )
  }

  return (
    <div>
      <div className="brand-lockup">
        <h1 className="brand">{i18n.brand}</h1>
        <span className="tag">{i18n.tagline}</span>
      </div>

      <div className="panel hero-setup">
        <h2>{i18n.onboarding.title}</h2>
        <p>Pays, enseigne et budget d’abord — comme un vrai trajet courses.</p>
        <div className="hero-metrics">
          <div className="metric">
            <label>{i18n.onboarding.chain}</label>
            <strong>{chain?.name ?? '—'}</strong>
          </div>
          <div className="metric">
            <label>{i18n.onboarding.budget}</label>
            <strong>{formatMoney(prefs.budget, prefs.country)}</strong>
          </div>
        </div>
      </div>

      <div className="step-dots" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={i <= step ? 'on' : ''} />
        ))}
      </div>

      {step === 0 && (
        <div className="panel">
          <div className="field">
            <label>{i18n.onboarding.country}</label>
            <select
              value={prefs.country}
              onChange={(e) => {
                const country = e.target.value as typeof prefs.country
                const first = chainsForCountry(country)[0]
                setPrefs((p) => ({
                  ...p,
                  country,
                  chainId: first?.id ?? p.chainId,
                  storeId: null,
                  budget: COUNTRIES[country].defaultBudget,
                  postalCode: country === 'FR' ? '75012' : country === 'BE' ? '1000' : '1200',
                }))
              }}
            >
              {COUNTRY_LIST.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name} ({c.currency})
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>{i18n.onboarding.chain}</label>
            <div className="chips">
              {chains.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip ${prefs.chainId === c.id ? 'on' : ''}`}
                  onClick={() => setPrefs((p) => ({ ...p, chainId: c.id, storeId: null }))}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <div className="field" style={{ marginBottom: 14 }}>
            <label htmlFor="hebdo-postal">{i18n.onboarding.postalPrimary}</label>
            <p className="muted" style={{ margin: '0 0 8px' }}>
              {i18n.onboarding.postalHint}
            </p>
            <div className="row-2">
              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="hebdo-postal">{COUNTRIES[prefs.country].postalLabel}</label>
                <input
                  id="hebdo-postal"
                  value={prefs.postalCode}
                  onChange={(e) => {
                    setPrefs((p) => ({ ...p, postalCode: e.target.value, storeId: null }))
                    setGeoMsg(null)
                  }}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder={prefs.country === 'FR' ? 'ex. 44000' : 'ex. 1000'}
                />
              </div>
              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="hebdo-city">{i18n.onboarding.cityOptional}</label>
                <input
                  id="hebdo-city"
                  value={cityHint}
                  onChange={(e) => setCityHint(e.target.value)}
                  autoComplete="address-level2"
                  placeholder="ex. Nantes"
                />
              </div>
            </div>
          </div>
          <div className="field">
            <label htmlFor="hebdo-radius">
              {i18n.onboarding.radius} ({i18n.onboarding.km})
            </label>
            <input
              id="hebdo-radius"
              type="number"
              min={5}
              max={80}
              value={prefs.radiusKm}
              onChange={(e) => setPrefs((p) => ({ ...p, radiusKm: Number(e.target.value) || 15 }))}
            />
          </div>
          {geoAllowed ? (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={useGeo}
              disabled={geoBusy}
              style={{ width: '100%', marginBottom: 10 }}
            >
              {geoBusy ? i18n.onboarding.geolocLoading : i18n.onboarding.geoloc}
            </button>
          ) : (
            <p className="muted" style={{ margin: '0 0 12px', padding: '10px 12px', background: '#eef7f1', borderRadius: 12 }}>
              {i18n.onboarding.geolocUnavailable}
            </p>
          )}
          {geoMsg && (
            <p
              role="status"
              className="muted"
              style={{ margin: '0 0 12px', padding: '10px 12px', background: 'var(--accent-soft)', borderRadius: 12, color: 'var(--ink-soft)' }}
            >
              {geoMsg}
            </p>
          )}
          <div className="field">
            <label>{i18n.onboarding.store}</label>
            {!postalOrigin && prefs.postalCode.trim().length >= 2 && (
              <p className="muted" style={{ margin: '0 0 8px' }}>
                Code postal non reconnu — vérifie la saisie (ex. 30210 pour le Gard).
              </p>
            )}
            <div className="store-list">
              {postalOrigin && stores.length === 0 && (
                <p className="muted" style={{ margin: 0, padding: '10px 12px', background: 'var(--accent-soft)', borderRadius: 12 }}>
                  Aucun magasin <strong>{chain?.name}</strong> dans {prefs.radiusKm} km autour de{' '}
                  <strong>{prefs.postalCode}</strong>. Élargis le rayon (ex. 40–60 km) ou change
                  d’enseigne — le magasin précédent a été retiré s’il n’était plus dans la zone.
                </p>
              )}
              {stores.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`store-option ${prefs.storeId === s.id ? 'on' : ''}`}
                  onClick={() => setPrefs((p) => ({ ...p, storeId: s.id }))}
                >
                  <strong>{s.name}</strong>
                  <div className="muted">
                    {s.city} ({s.postalCode}) · {s.distanceKm < 10 ? s.distanceKm.toFixed(1) : s.distanceKm.toFixed(0)} km depuis {prefs.postalCode}
                    {s.hasDrive ? ' · Drive' : ''}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="panel">
          <div className="field">
            <label>{i18n.onboarding.priceTier}</label>
            <p className="muted" style={{ margin: '0 0 8px' }}>
              {i18n.onboarding.priceTierHint}
            </p>
            <div className="chips">
              {PRICE_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  title={tier.hint}
                  className={`chip ${(prefs.priceTier ?? 'confort') === tier.id ? 'on' : ''}`}
                  onClick={() =>
                    setPrefs((p) => ({
                      ...p,
                      priceTier: tier.id,
                      budget: suggestedBudget(tier.id, p.people),
                    }))
                  }
                >
                  {tier.label}
                </button>
              ))}
            </div>
            <p className="muted" style={{ margin: '8px 0 0' }}>
              {tierById(prefs.priceTier).hint}
            </p>
          </div>
          <div className="field">
            <label>
              {i18n.onboarding.budget} ({COUNTRIES[prefs.country].currencySymbol})
            </label>
            <input
              type="number"
              min={20}
              max={400}
              value={prefs.budget}
              onChange={(e) => setPrefs((p) => ({ ...p, budget: Number(e.target.value) || 0 }))}
            />
            <p className="muted" style={{ margin: '6px 0 0' }}>
              Suggéré pour ce tarif :{' '}
              {formatMoney(suggestedBudget(prefs.priceTier, prefs.people), prefs.country)} — la
              semaine et la liste restent dans ce budget (swaps auto).
            </p>
          </div>
          <div className="field">
            <label>{i18n.onboarding.people}</label>
            <p className="muted" style={{ margin: '0 0 8px' }}>
              {i18n.onboarding.peopleHint}
            </p>
            <div className="chips">
              {PEOPLE_PRESETS.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`chip ${prefs.people === n ? 'on' : ''}`}
                  onClick={() =>
                    setPrefs((p) => ({
                      ...p,
                      people: n,
                      budget: suggestedBudget(p.priceTier, n),
                    }))
                  }
                >
                  {n} {n === 1 ? 'pers.' : 'pers.'}
                </button>
              ))}
            </div>
            <div className="row-2" style={{ marginTop: 10, alignItems: 'end' }}>
              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="people-custom">{i18n.onboarding.peopleCustom}</label>
                <input
                  id="people-custom"
                  type="number"
                  min={1}
                  max={12}
                  value={prefs.people}
                  onChange={(e) => {
                    const people = Math.min(12, Math.max(1, Number(e.target.value) || 1))
                    setPrefs((p) => ({
                      ...p,
                      people,
                      budget: suggestedBudget(p.priceTier, people),
                    }))
                  }}
                />
              </div>
              <p className="muted" style={{ margin: '0 0 14px' }}>
                Quantités recettes & packs courses × {prefs.people}
              </p>
            </div>
          </div>
          <div className="field">
            <label>{i18n.onboarding.cookTime}</label>
            <p className="muted" style={{ margin: '0 0 8px' }}>
              {i18n.onboarding.cookTimeHint}
            </p>
            <div className="chips">
              {COOK_SPEEDS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  title={s.hint}
                  className={`chip ${prefs.maxCookMin === s.maxMin ? 'on' : ''}`}
                  onClick={() => setPrefs((p) => ({ ...p, maxCookMin: s.maxMin }))}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="muted" style={{ margin: '8px 0 0' }}>
              {(COOK_SPEEDS.find((s) => s.maxMin === prefs.maxCookMin) ?? COOK_SPEEDS[1]).hint} —
              seules les recettes ≤ {prefs.maxCookMin} min sont proposées.
            </p>
          </div>
          <div className="field">
            <label>{i18n.onboarding.menuTheme}</label>
            <p className="muted" style={{ margin: '0 0 8px' }}>
              {i18n.onboarding.menuThemeHint}
            </p>
            <div className="chips">
              {MENU_THEMES.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  title={th.hint}
                  className={`chip ${(prefs.menuTheme ?? 'mixte') === th.id ? 'on' : ''}`}
                  onClick={() => setPrefs((p) => ({ ...p, menuTheme: th.id }))}
                >
                  {th.label}
                </button>
              ))}
            </div>
            {(prefs.menuTheme ?? 'mixte') === 'couleurs_monde' && (
              <p className="muted" style={{ margin: '8px 0 0' }}>
                {worldFocusLabel()}
              </p>
            )}
            {MENU_THEMES.find((th) => th.id === (prefs.menuTheme ?? 'mixte')) && (
              <p className="muted" style={{ margin: '6px 0 0' }}>
                {MENU_THEMES.find((th) => th.id === (prefs.menuTheme ?? 'mixte'))!.hint}
              </p>
            )}
          </div>
          <p className="muted" style={{ margin: '0 0 8px' }}>
            {i18n.onboarding.mealsHint}
          </p>
          <div className="chips" style={{ marginBottom: 8 }}>
            <button
              type="button"
              className={`chip ${prefs.includeBreakfast !== false ? 'on' : ''}`}
              onClick={() =>
                setPrefs((p) => ({ ...p, includeBreakfast: p.includeBreakfast === false }))
              }
            >
              {i18n.onboarding.includeBreakfast}
            </button>
            <button
              type="button"
              className={`chip ${prefs.includeSnack !== false ? 'on' : ''}`}
              onClick={() => setPrefs((p) => ({ ...p, includeSnack: p.includeSnack === false }))}
            >
              {i18n.onboarding.includeSnack}
            </button>
            <button
              type="button"
              className={`chip ${prefs.balance ? 'on' : ''}`}
              onClick={() => setPrefs((p) => ({ ...p, balance: !p.balance }))}
            >
              {i18n.onboarding.balance}
            </button>
            <button
              type="button"
              className={`chip ${prefs.preferLocal ? 'on' : ''}`}
              onClick={() => setPrefs((p) => ({ ...p, preferLocal: !p.preferLocal }))}
            >
              {i18n.onboarding.local}
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="panel">
          <div className="field">
            <label>{i18n.onboarding.diets}</label>
            <p className="muted" style={{ margin: '0 0 8px' }}>
              {i18n.onboarding.dietsHint}
            </p>
            <div className="chips">
              {DIETS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  title={d.hint}
                  className={`chip ${(prefs.diets ?? []).includes(d.id) ? 'on' : ''}`}
                  onClick={() => toggle('diets', d.id)}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label>{i18n.onboarding.cuisines}</label>
            <div className="chips">
              {CUISINES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${prefs.cuisines.includes(c) ? 'on' : ''}`}
                  onClick={() => toggle('cuisines', c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label>{i18n.onboarding.exclusions}</label>
            <div className="chips">
              {EXCLUSIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${prefs.exclusions.includes(c) ? 'on' : ''}`}
                  onClick={() => toggle('exclusions', c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label>{i18n.onboarding.allergens}</label>
            <div className="chips">
              {ALLERGENS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${prefs.allergens.includes(c) ? 'on' : ''}`}
                  onClick={() => toggle('allergens', c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="panel">
          <div className="field">
            <label>{i18n.onboarding.pantry}</label>
            <p className="muted">Cochez ce que vous avez déjà — retiré de la liste courses.</p>
            <div className="chips">
              {pantry.slice(0, 24).map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`chip ${prefs.pantryIds.includes(name) ? 'on' : ''}`}
                  onClick={() => toggle('pantryIds', name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="btn-row" style={{ marginTop: 14 }}>
        {step > 0 && (
          <button type="button" className="btn btn-ghost" onClick={() => setStep((s) => s - 1)}>
            {i18n.onboarding.back}
          </button>
        )}
        {step < 3 ? (
          <button type="button" className="btn btn-secondary" onClick={() => setStep((s) => s + 1)}>
            {i18n.onboarding.next}
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={generate}>
            {i18n.onboarding.generate}
          </button>
        )}
      </div>
    </div>
  )
}
