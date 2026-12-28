# k-meteoradar

Deploys [k-meteoradar](https://github.com/kalisio/k-meteoradar), a [Krawler](https://kalisio.github.io/krawler/) job that downloads public rainfall radar data from [Météo-France](https://portail-api.meteofrance.fr/). The files are written to an [rclone](https://rclone.org/) remote named `store`, configured through environment variables.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-meteoradar -f values.yaml
```

## Configuration

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-meteoradar` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `*/15 * * * *` | Schedule of the job |
| `env.rcloneConfigStoreType` | string | `""` | Type of the `store` [rclone remote](https://rclone.org/docs/#environment-variables) (`RCLONE_CONFIG_STORE_TYPE`) |
| `env.rcloneConfigStoreProvider` | string | `""` | Provider of the `store` [rclone remote](https://rclone.org/docs/#environment-variables) (`RCLONE_CONFIG_STORE_PROVIDER`) |
| `env.rcloneConfigStoreRegion` | string | `""` | Region of the `store` [rclone remote](https://rclone.org/docs/#environment-variables) (`RCLONE_CONFIG_STORE_REGION`) |
| `env.rcloneConfigStoreEndpoint` | string | `""` | Endpoint of the `store` [rclone remote](https://rclone.org/docs/#environment-variables) (`RCLONE_CONFIG_STORE_ENDPOINT`) |
| `env.rcloneConfigStoreAccessKeyId` | string | `""` | Access key of the `store` [rclone remote](https://rclone.org/docs/#environment-variables) (`RCLONE_CONFIG_STORE_ACCESS_KEY_ID`) |
| `env.rcloneConfigStoreSecretAccessKey` | string | `""` | Secret access key of the `store` [rclone remote](https://rclone.org/docs/#environment-variables) (`RCLONE_CONFIG_STORE_SECRET_ACCESS_KEY`) |
| `env.storePath` | string | `""` | Path where the files are stored (`STORE_PATH`) |
| `env.debug` | string | `""` | Namespaces for which the debug output is enabled (`DEBUG`) |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Examples

Store the files in an S3 bucket:

```yaml
env:
  rcloneConfigStoreType: s3
  rcloneConfigStoreProvider: Other
  rcloneConfigStoreEndpoint: https://s3.example.com
  rcloneConfigStoreRegion: my-region
  storePath: my-bucket/radar
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-meteoradar -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
