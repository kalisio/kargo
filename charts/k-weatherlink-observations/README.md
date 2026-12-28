# k-weatherlink-observations

Deploys [krawler-weatherlink](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-weatherlink), a [Krawler](https://kalisio.github.io/krawler/) job that downloads environmental observations from the [WeatherLink](https://www.weatherlink.com/) service.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `db-url`, `api-key`, `api-secret`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-weatherlink-observations -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-weatherlink` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `0 * * * *` | Schedule of the job |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `db-url` by default (`DB_URL`) |
| `env.ttl` | string | `604800` | Time to live of the data, in seconds (`TTL`) |
| `env.apiKey` | object | `{"secret": "", "key": ""}` | WeatherLink API key. Read from the key `api-key` by default (`API_KEY`) |
| `env.apiSecret` | object | `{"secret": "", "key": ""}` | WeatherLink API secret used to sign the requests. Read from the key `api-secret` by default (`API_SECRET`) |
| `env.dataType` | string | `""` | [Data types](https://weatherlink.github.io/v2-api/data-structure-types) to retrieve, for example `1,11,13`. All types are retrieved when empty (`DATA_TYPE`) |
| `env.timeout` | string | `1800000` | Maximum duration of the job, in milliseconds (`TIMEOUT`) |
| `env.stnCollection` | string | `""` | Collection where the stations are stored (`STN_COLLECTION`) |
| `env.obsCollection` | string | `""` | Collection where the observations are stored (`OBS_COLLECTION`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `env.successRate` | string | `1` | Ratio of successful tasks required for the job to succeed (`SUCCESS_RATE`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-weatherlink-observations -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
