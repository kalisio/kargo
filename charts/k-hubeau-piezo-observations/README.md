# k-hubeau-piezo-observations

Deploys [krawler-hubeau](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-hubeau), a [Krawler](https://kalisio.github.io/krawler/) job that downloads the piezometric observations from the [Hub'Eau](https://hubeau.eaufrance.fr/) French open data portal.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the key `db-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-hubeau-piezo-observations -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-hubeau` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `*/30 * * * *` | Schedule of the job |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `db-url` by default (`DB_URL`) |
| `env.ttl` | string | `2592000` | Time to live of the data, in seconds (`TTL`) |
| `env.history` | string | `86400000` | Depth of the data history to download, in milliseconds (`HISTORY`) |
| `env.timeout` | string | `1800000` | Maximum duration of the job, in milliseconds (`TIMEOUT`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `env.successRate` | string | `0.5` | Ratio of successful tasks required for the job to succeed (`SUCCESS_RATE`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-hubeau-piezo-observations -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
