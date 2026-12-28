# k-ineris-prevair-forecasts

Deploys [krawler-ineris](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-ineris), a [Krawler](https://kalisio.github.io/krawler/) job that publishes the [PREV'AIR](https://www.prevair.org/) air quality forecasts as COG files on an object storage.

## Prerequisites

- A Secret named after `global.secret`, or after the release by default, with the keys `s3-access-key-id`, `s3-secret-access-key`. See [secret references](../kargo/README.md#secret-references).

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-ineris-prevair-forecasts -f values.yaml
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
| `cron` | string | `0 9 * * *` | Schedule of the job |
| `env.statistics` | string | `daily-mean,daily-max` | Comma-separated list of statistics to process (`STATISTICS`) |
| `env.productionDate` | string | `""` | Production to process, as `YYYY-MM-DD`. The latest one is used when empty (`PRODUCTION_DATE`) |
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

Read the sensitive variables from the `my-secret` Secret, with a custom key for `env.s3AccessKeyId`:

```yaml
global:
  secret: my-secret
env:
  s3AccessKeyId:
    key: my-key
  s3Endpoint: https://s3.example.com
  s3Bucket: my-bucket
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-ineris-prevair-forecasts -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The Secrets referenced by the chart are not removed.
