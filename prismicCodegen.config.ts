import type { Config } from 'prismic-ts-codegen'

const config: Config = {
  output: './src/types.generated.ts',
  repositoryName: 'lotsofs',
  accessToken:
    'MC5hSTRRMlJJQUFCNEFjSkVt.c--_ve-_ve-_ve-_ve-_vWJ8Ce-_ve-_ve-_vWh1fhbvv73vv70s77-9PD4J77-9UlVp77-977-9U3bvv70',
  customTypesAPIToken:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0eXBlIjoibWFjaGluZTJtYWNoaW5lIiwiZGJpZCI6ImpvaGFubmEtMWJjYjdjOGYtMDcyMS00NDRiLWFmNTItNTRmNWMxYmY4MmQ2XzUiLCJkYXRlIjoxNzU0MTQ0NTY4LCJkb21haW4iOiJqb2hhbm5hIiwiYXBwTmFtZSI6ImRldmVsb3BtZW50IiwiaWF0IjoxNzU0MTQ0NTY4fQ.Ym1cnPmGYN874zfnmpLACnuy2zunxb1oQGf7hkT0dJQ',
  models: {
    fetchFromRepository: true,
  },
}

export default config
