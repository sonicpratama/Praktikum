// Kelas Tailwind yang dipakai berulang
export const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200'
export const labelCls = 'mb-1 block text-sm font-medium'
export const btnPrimary =
  'rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50'
export const btnGray =
  'rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50 disabled:opacity-50'
export const btnDanger =
  'rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50'
export const cardCls = 'rounded-xl bg-white p-5 shadow'

// Pesan error satu field dari respons 422
export const fieldError = (errors, name) => errors?.[name]?.[0]
