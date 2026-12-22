export const DEFAULT_BRANCHES = ['Branch 1', 'Branch 2', 'Branch 3', 'Branch 4']
const KEY = 'bh-branch-names'

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    if (
      Array.isArray(v) &&
      v.length === DEFAULT_BRANCHES.length &&
      v.every((s) => typeof s === 'string' && s.trim())
    ) {
      return v
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_BRANCHES
}

// Live array: Settings se naam badalne par isi ko update kiya jata hai
export const BRANCHES = ['All', ...load()]

export function setBranchNames(names) {
  BRANCHES.splice(1, BRANCHES.length - 1, ...names)
  try {
    localStorage.setItem(KEY, JSON.stringify(names))
  } catch {
    /* ignore */
  }
}

// Demo seeds mai "Branch 1-4" likha hota hai, unhe current naamon mai badalta hai
export const localize = (name) => {
  const i = DEFAULT_BRANCHES.indexOf(name)
  return i >= 0 ? BRANCHES[i + 1] : name
}

export const localizeList = (list) => list.map((x) => ({ ...x, branch: localize(x.branch) }))