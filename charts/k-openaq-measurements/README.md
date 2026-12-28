# k-openaq-measurements

Deploys [krawler-openaq](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-openaq), a [Krawler](https://kalisio.github.io/krawler/) job that downloads air quality measurements from [OpenAQ](https://openaq.org/).

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `api-key`, `db-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-openaq-measurements -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-openaq` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `0 * * * *` | Schedule of the job |
| `env.apiKey` | object | `{"secret": "", "key": ""}` | OpenAQ API key. Read from the key `api-key` by default (`API_KEY`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `db-url` by default (`DB_URL`) |
| `env.lookbackPeriod` | string | `PT3H` | Period, starting from now, beyond which a measurement is ignored, as an ISO 8601 duration (`LOOKBACK_PERIOD`) |
| `env.delay` | integer | `1200` | Delay between two requests to the API, in milliseconds (`DELAY`) |
| `env.ttl` | integer | `2592000` | Time to live of the data, in seconds (`TTL`) |
| `env.timeout` | integer | `3600000` | Maximum duration of the job, in milliseconds (`TIMEOUT`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-openaq-measurements -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
