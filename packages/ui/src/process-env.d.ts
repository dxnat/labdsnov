// The one Node global the library reads: bundlers (Next.js, Vite) replace
// `process.env.NODE_ENV` at build time. Declared here instead of pulling in
// @types/node.
declare const process: { env: { NODE_ENV?: string } }
