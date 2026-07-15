// TypeScript crm utility library (build variant 3)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-crm-token-123'

export interface CrmOptions {
  name: string
  status?: any // 'any' weakens typing (smell)
}

export function createCrm(opts: CrmOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
