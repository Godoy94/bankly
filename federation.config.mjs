import {
  withNativeFederation,
  fromPackageJson,
  shareAngularLocales,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'bankly',

  shared: {
    ...fromPackageJson().patch(['@angular/*'], { includeSecondaries: { keepAll: true } }).get(),
    ...shareAngularLocales(['pt'], { build: 'package' }),
  },

  skip: ['rxjs/ajax', 'rxjs/fetch', 'rxjs/testing', 'rxjs/webSocket'],

  features: {
    denseChunking: true,
    denseExternals: true,
    strictImports: false,
  },
});