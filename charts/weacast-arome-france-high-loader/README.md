# weacast-arome-france-high-loader

Deploys [weacast-loader](https://github.com/weacast/weacast-loader), a [Krawler](https://kalisio.github.io/krawler/) job that downloads the high resolution forecast data of the AROME France model.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `meteo-france-token`, `db-url`, `sync-db-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/weacast-arome-france-high-loader -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `weacast/weacast-arome` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `10 * * * *` | Schedule of the job |
| `env.meteoFranceToken` | object | `{"secret": "", "key": ""}` | Token used to access the Météo-France API. Read from the key `meteo-france-token` by default (`METEO_FRANCE_TOKEN`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `db-url` by default (`DB_URL`) |
| `env.syncDbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the synchronization database. Read from the key `sync-db-url` by default (`SYNC_DB_URL`) |
| `env.workersLimit` | string | `2` | Maximum number of workers (`WORKERS_LIMIT`) |
| `env.requestDelay` | string | `3000` | Delay between two requests, in milliseconds (`REQUEST_DELAY`) |
| `env.ttl` | string | `null` | Time to live of the data, in seconds (`TTL`) |
| `env.upperLimit` | string | `86400` | Timespan of the forecast data to download, in seconds (`UPPER_LIMIT`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `env.successRate` | string | `0.75` | Ratio of successful tasks required for the job to succeed (`SUCCESS_RATE`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/weacast-arome-france-high-loader -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
