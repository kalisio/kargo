# k-rte-generation

Deploys [krawler-rte](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-rte), a [Krawler](https://kalisio.github.io/krawler/) job that downloads generation data of the French electrical network operated by [RTE](https://data.rte-france.com/).

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `client-id`, `client-secret`, `db-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-rte-generation -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-rte` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `0 * * * *` | Schedule of the job |
| `env.clientId` | object | `{"secret": "", "key": ""}` | Client id used to access the RTE API. Read from the key `client-id` by default (`CLIENT_ID`) |
| `env.clientSecret` | object | `{"secret": "", "key": ""}` | Client secret used to access the RTE API. Read from the key `client-secret` by default (`CLIENT_SECRET`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `db-url` by default (`DB_URL`) |
| `env.ttl` | string | `2592000` | Time to live of the data, in seconds (`TTL`) |
| `env.history` | string | `86400` | Depth of the data history to download, in seconds (`HISTORY`) |
| `env.timeout` | string | `1800000` | Maximum duration of the job, in milliseconds (`TIMEOUT`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `env.successRate` | string | `1` | Ratio of successful tasks required for the job to succeed (`SUCCESS_RATE`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-rte-generation -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
