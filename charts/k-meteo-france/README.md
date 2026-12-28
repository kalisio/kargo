# k-meteo-france

Deploys [krawler-meteofrance](https://github.com/kalisio/krawler-ekosystem/tree/master/packages/krawler-meteofrance), a [Krawler](https://kalisio.github.io/krawler/) job that downloads raw forecast data of the [Météo-France](https://portail-api.meteofrance.fr/) ARPEGE and AROME models. The chart does not declare any `env` value: use the [common values](../kargo/README.md#common-values) `env` and `rawEnv` to configure the job.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-meteo-france -f values.yaml
```

## Configuration

The chart also supports the [common values](../kargo/README.md#common-values) of the `kargo` library.

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global.secret` | string | `""` | Name of the Secret holding the sensitive variables. Defaults to the release name |
| `commonAnnotations` | object | `{}` | Annotations added to all resources. Evaluated as a template |
| `commonLabels` | object | `{}` | Labels added to all resources. Evaluated as a template |
| `image.repository` | string | `kalisio/k-meteofrance` | Image repository |
| `image.tag` | string | `""` | Image tag. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `forceRestart` | boolean | `false` | Forces the image to be pulled again |
| `cron` | string | `20 * * * *` | Schedule of the job |
| `resources` | object | `{}` | Resource requests and limits |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | Security context of the pod |

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/k-meteo-france -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```
