import { useMemo, useState } from 'react'
import { ComposedChart, Scatter, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { mulberry32 } from '../../lib/stats'
import { glmLogLik, invLink, irlsFit, type GlmFamily } from '../../lib/glm'

type Family = GlmFamily

const FAMILIES: Record<Family, { label: string; truth: [number, number]; yMax: number }> = {
  logit: { label: 'Bernoulli – logit link', truth: [-0.5, 1.5], yMax: 1.05 },
  probit: { label: 'Bernoulli – probit link', truth: [-0.3, 0.9], yMax: 1.05 },
  poisson: { label: 'Poisson – log link', truth: [0.5, 0.45], yMax: 14 },
}

export function GLMLinkExplorerWidget() {
  const [family, setFamily] = useState<Family>('logit')
  const [b0, setB0] = useState(0)
  const [b1, setB1] = useState(1)
  const [seed, setSeed] = useState(7)
  const [separated, setSeparated] = useState(false)
  const binary = family !== 'poisson'

  const points = useMemo(() => {
    const rand = mulberry32(seed + (family === 'poisson' ? 1000 : 0))
    const [t0, t1] = FAMILIES[family].truth
    return Array.from({ length: 40 }, () => {
      const x = Math.round((-3 + 6 * rand()) * 100) / 100
      const { mu } = invLink(family, t0 + t1 * x)
      let y = 0
      if (family === 'poisson') { const L = Math.exp(-mu); let p = rand(); while (p > L) { y++; p *= rand() } }
      else y = separated ? (x > 0.4 ? 1 : 0) : rand() < mu ? 1 : 0
      return { x, y }
    })
  }, [family, seed, separated])

  const curve = useMemo(() => Array.from({ length: 61 }, (_, i) => {
    const x = -3 + i * 0.1
    return { x: Math.round(x * 10) / 10, mu: Math.min(invLink(family, b0 + b1 * x).mu, FAMILIES[family].yMax) }
  }), [family, b0, b1])

  const ll = glmLogLik(family, b0, b1, points)
  const fit = useMemo(() => irlsFit(family, points), [family, points])
  const mle = fit.beta
  const clamp = (v: number) => Math.max(-6, Math.min(6, Math.round(v * 100) / 100))

  const slider = (label: string, v: number, set: (n: number) => void) => (
    <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
      {label}
      <input type="range" min={-6} max={6} step={0.05} aria-label={label} value={v} onChange={e => set(Number(e.target.value))} className="w-36 accent-indigo-500" />
      <span className="font-mono text-indigo-600 dark:text-indigo-400 w-12">{v.toFixed(2)}</span>
    </label>
  )

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Link-Function Explorer</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Pick a family and link, then move β₀ and β₁. The curve is μ(x) = g⁻¹(β₀ + β₁x) over 40 simulated responses.
        Watch the log-likelihood rise as the curve tracks the data, then press "Jump to MLE" to let IRLS find the maximum.
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {(Object.keys(FAMILIES) as Family[]).map(f => (
          <button key={f} onClick={() => setFamily(f)}
            className={`px-3 py-1 rounded text-sm border ${family === f ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'}`}>
            {FAMILIES[f].label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 mb-3">
        {slider('β₀', b0, setB0)}
        {slider('β₁', b1, setB1)}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => { setB0(clamp(mle[0])); setB1(clamp(mle[1])) }} disabled={!fit.converged}
          className="px-3 py-1 rounded text-sm bg-green-600 text-white hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed">Jump to MLE (IRLS)</button>
        <button onClick={() => setSeed(s => s + 1)}
          className="px-3 py-1 rounded text-sm border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">Resample data</button>
        {binary && (
          <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
            <input type="checkbox" checked={separated} onChange={e => setSeparated(e.target.checked)} />
            perfectly separated data (y = 1 exactly when x &gt; 0.4)
          </label>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm">
        <div className="rounded-md bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-indigo-800 dark:text-indigo-200">
          ℓₙ(β) at current β: <span className="font-mono font-semibold">{ll.toFixed(2)}</span>
        </div>
        {fit.converged ? (
          <div className="rounded-md bg-green-50 dark:bg-green-900/30 px-3 py-2 text-green-800 dark:text-green-200">
            max ℓₙ = <span className="font-mono font-semibold">{fit.logLik.toFixed(2)}</span> at β̂ = ({mle[0].toFixed(2)}, {mle[1].toFixed(2)})
            <span className="block text-xs opacity-80">IRLS converged in {fit.iterations} iterations{(Math.abs(mle[0]) > 6 || Math.abs(mle[1]) > 6) ? ' (β̂ is outside the slider range)' : ''}</span>
          </div>
        ) : (
          <div className="rounded-md bg-red-50 dark:bg-red-900/30 px-3 py-2 text-red-800 dark:text-red-200">
            <span className="font-semibold">No finite MLE found.</span>{' '}
            {fit.problem === 'singular'
              ? 'The design is singular (rank < 2), so β is not identifiable.'
              : `IRLS diverged after ${fit.iterations} iterations (β ≈ (${mle[0].toFixed(1)}, ${mle[1].toFixed(1)}) and growing): ℓₙ keeps rising towards its supremum without reaching it. This is what separation looks like.`}
          </div>
        )}
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart margin={{ top: 5, right: 20, bottom: 15, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis type="number" dataKey="x" domain={[-3, 3]} tick={{ fontSize: 11 }}
            label={{ value: 'x', position: 'insideBottom', offset: -8, fontSize: 12 }} />
          <YAxis type="number" domain={[0, FAMILIES[family].yMax]} tick={{ fontSize: 11 }} allowDataOverflow />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }} />
          <Legend verticalAlign="top" height={28} />
          <Scatter name="observed Y" data={points} dataKey="y" fill="#f97316" fillOpacity={0.7} />
          <Line name="μ(x) = g⁻¹(β₀ + β₁x)" data={curve} dataKey="mu" stroke="#6366f1" strokeWidth={2.5} dot={false} type="monotone" isAnimationActive={false} />
        </ComposedChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Logit and probit curves look alike but probit has thinner tails; the log link can only produce positive means. Any β gives a valid mean — that is the whole point of the link. Tick "perfectly separated" to see a data set with no finite MLE: the likelihood is still concave, but its maximum is never attained.
      </p>
    </div>
  )
}
