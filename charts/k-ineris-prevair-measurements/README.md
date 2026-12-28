# k-ineris-prevair-measurements

Deploys [krawler-ineris](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-ineris), a [Krawler](https://kalisio.github.io/krawler/) job that publishes the GEOD'AIR measurements as GeoJSON files for [PREV'AIR](https://www.prevair.org/) on an object storage. Its default schedule follows the [k-ineris-geodair-measurements](../k-ineris-geodair-measurements/README.md) job.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `db-url`, `s3-access-key-id`, `s3-secret-access-key`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-ineris-prevair-measurements -f values.yaml
```

## Configuration

Values of type `object` with the `secret` and `key` fields are [secret references](../kargo/README.md#secret-references).

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-ineris` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `45 * * * *` | Schedule of the job |
| `env.dbUrl` | object | `{"secret": "", "key": ""}` | Connection string of the MongoDB database holding the GEOD'AIR measurements. Read from the key `db-url` by default (`DB_URL`) |
| `env.statistic` | string | `hourly-mean` | Statistic to process: `hourly-mean`, `daily-mean`, `daily-max`, `rolling-mean-8h` or `daily-max-8h` (`STATISTIC`) |
| `env.pollutants` | string | `""` | Comma-separated list of GEOD'AIR pollutant codes. The default pollutants are used when empty (`POLLUTANTS`) |
| `env.lookbackPeriod` | string | `""` | Period to process, as an ISO 8601 duration. When empty: `PT6H` for hourly statistics, `P2D` for daily ones (`LOOKBACK_PERIOD`) |
| `env.pathData` | string | `/tmp/data` | Directory where the files are written before being published (`PATH_DATA`) |
| `env.s3Endpoint` | string | `""` | S3 endpoint (`S3_ENDPOINT`) |
| `env.s3Region` | string | `""` | S3 region (`S3_REGION`) |
| `env.s3Bucket` | string | `""` | S3 bucket where the files are stored (`S3_BUCKET`) |
| `env.s3BucketPath` | string | `""` | Path prefix in the bucket (`S3_BUCKET_PATH`) |
| `env.s3Acl` | string | `private` | ACL of the published files: `private` or `public-read` (`S3_ACL`) |
| `env.s3AccessKeyId` | object | `{"secret": "", "key": ""}` | S3 access key. Read from the key `s3-access-key-id` by default (`S3_ACCESS_KEY_ID`) |
| `env.s3SecretAccessKey` | object | `{"secret": "", "key": ""}` | S3 secret access key. Read from the key `s3-secret-access-key` by default (`S3_SECRET_ACCESS_KEY`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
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
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-ineris-prevair-measurements -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
