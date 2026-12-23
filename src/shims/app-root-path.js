// Workers have no require.main, which the real app-root-path reads on import.
// TypeORM only uses .path to look for an ormconfig file, which this app doesn't use.
const appRootPath = { path: "/" }

export default appRootPath
