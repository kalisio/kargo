# k-meteofrance-paquetobs-observations-6m

Deploys [krawler-meteofrance](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-meteofrance), a [Krawler](https://kalisio.github.io/krawler/) job that downloads the 6-minute observations of the observation package from the [Météo-France](https://portail-api.meteofrance.fr/) public API.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `db-url`, `paquetobs-token`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-meteofrance-paquetobs-observations-6m -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-meteofrance` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `2-59/6 * * * *` | Schedule of the job |
| `env.frequency` | string | `infrahoraire-6m` | Frequency used in the Météo-France endpoint to fetch the packages (`FREQUENCY`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `db-url` by default (`DB_URL`) |
| `env.paquetobsToken` | object | `{"secret": "", "key": ""}` | Token used to access the observation package API. Read from the key `paquetobs-token` by default (`PAQUETOBS_TOKEN`) |
| `env.latency` | string | `6` | Latency of the observations to collect (`LATENCY`) |
| `env.departments` | string | `""` | Departments used to filter the stations (`DEPARTMENTS`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-meteofrance-paquetobs-observations-6m -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
