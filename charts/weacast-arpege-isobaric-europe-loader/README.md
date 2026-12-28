# weacast-arpege-isobaric-europe-loader

Deploys [weacast-loader](https://github.com/weacast/weacast-loader), a [Krawler](https://kalisio.github.io/krawler/) job that downloads the isobaric forecast data of the ARPEGE Europe model.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `meteo-france-token`, `db-url`, `sync-db-url`, `s3-access-key`, `s3-secret-access-key`, `slack-webhook-url`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/weacast-arpege-isobaric-europe-loader -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `weacast/weacast-arpege` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `45 * * * *` | Schedule of the job |
| `env.meteoFranceToken` | object | `{"secret": "", "key": ""}` | Token used to access the Météo-France API. Read from the key `meteo-france-token` by default (`METEO_FRANCE_TOKEN`) |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | MongoDB connection string. Read from the key `db-url` by default (`DB_URL`) |
| `env.syncDbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the synchronization database. Read from the key `sync-db-url` by default (`SYNC_DB_URL`) |
| `env.workersLimit` | string | `""` | Maximum number of workers (`WORKERS_LIMIT`) |
| `env.requestDelay` | string | `""` | Delay between two requests, in milliseconds (`REQUEST_DELAY`) |
| `env.ttl` | string | `null` | Time to live of the data, in seconds (`TTL`) |
| `env.upperLimit` | string | `172800` | Timespan of the forecast data to download, in seconds (`UPPER_LIMIT`) |
| `env.s3Endpoint` | string | `""` | S3 endpoint (`S3_ENDPOINT`) |
| `env.s3Bucket` | string | `""` | S3 bucket where the files are stored (`S3_BUCKET`) |
| `env.s3AccessKey` | object | `{"secret": "", "key": ""}` | S3 access key. Read from the key `s3-access-key` by default (`S3_ACCESS_KEY`) |
| `env.s3SecretAccessKey` | object | `{"secret": "", "key": ""}` | S3 secret access key. Read from the key `s3-secret-access-key` by default (`S3_SECRET_ACCESS_KEY`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `env.slackWebhookUrl` | object | `{"secret": "", "key": ""}` | Slack webhook used to report failures. Read from the key `slack-webhook-url` by default (`SLACK_WEBHOOK_URL`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Examples

Read the sensitive variables from the `my-secret` Secret, with a custom key for `env.dbUrl`:

```yaml
global:
  secret: my-secret
env:
  dbUrl:
    key: mongodb-url
  s3Endpoint: https://s3.example.com
  s3Bucket: my-bucket
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/weacast-arpege-isobaric-europe-loader -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
