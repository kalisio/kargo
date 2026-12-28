# k-icos-observations

Deploys [krawler-icos](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-icos), a [Krawler](https://kalisio.github.io/krawler/) job that downloads the atmospheric observations from the [ICOS Carbon Portal](https://www.icos-cp.eu/).

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `user-email`, `user-password`, `db-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-icos-observations -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-icos` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `0 * * * *` | Schedule of the job |
| `env.userEmail` | object | `{"secret": "", "key": ""}` | Account email used to access the ICOS API. Read from the key `user-email` by default (`USER_EMAIL`) |
| `env.userPassword` | object | `{"secret": "", "key": ""}` | Account password used to access the ICOS API. Read from the key `user-password` by default (`USER_PASSWORD`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `db-url` by default (`DB_URL`) |
| `env.ttl` | string | `2592000` | Time to live of the data, in seconds (`TTL`) |
| `env.history` | string | `86400` | Depth of the data history to download, in seconds (`HISTORY`) |
| `env.timeout` | string | `1800000` | Maximum duration of the job, in milliseconds (`TIMEOUT`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `env.successRate` | string | `0.75` | Ratio of successful tasks required for the job to succeed (`SUCCESS_RATE`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-icos-observations -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
