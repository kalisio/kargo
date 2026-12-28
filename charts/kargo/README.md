# kargo

Library chart that groups the templates shared by the Kargo charts. It is not deployable by itself.

## Installation

Declare the library as a dependency in the `Chart.yaml` file of the chart:

```yaml
dependencies:
  - name: kargo
    version: x.x.x
    repository: file://../kargo
```

Then fetch it:

```bash
helm dependency update charts/my-chart
```

## Configuration

### Resource templates

These templates take the root context and read the [common values](#common-values).

| Template | Description |
| --- | --- |
| `kargo.deployment` | Deployment of a service |
| `kargo.kdk-deployment` | Deployment of a KDK-based application or service, with support for distribution |
| `kargo.krawler-cronjob` | CronJob of a Krawler job. Runs do not overlap by default and a failed run is not retried |
| `kargo.service` | Service, created when `service.enabled` is `true` |
| `kargo.ingress` | Ingress, created when `ingress.enabled` is `true`. The host is `<chart name>.<global.subdomain>` |
| `kargo.secret` | Secret built from the `secret` value |

### Common values

The charts built on the resource templates support these values, even when their `values.yaml` file does not declare them. The defaults below apply when a value is not set. The `README.md` file of each chart lists the defaults specific to the chart.

| Value | Type | Default | Templates | Description |
| --- | --- | --- | --- | --- |
| `global.subdomain` | string | - | kdk-deployment, krawler-cronjob, ingress | Subdomain of the platform, passed to the container as `SUBDOMAIN` and used to compute the ingress host |
| `global.certIssuer` | string | - | ingress | cert-manager cluster issuer |
| `global.secret` | string | release name | deployment, kdk-deployment, krawler-cronjob | Secret used by the [secret references](#secret-references) |
| `nameOverride` | string | chart name | all | Name used instead of the chart name |
| `fullnameOverride` | string | - | all | Full name of the resources. Defaults to `<release>-<name>`, or to the release name when it contains the name |
| `hostOverride` | string | chart name | ingress | Prefix of the ingress host |
| `commonLabels` | object | - | all | Labels added to the resources. Evaluated as a template |
| `commonAnnotations` | object | - | all | Annotations added to the resources. Evaluated as a template |
| `imagePullSecrets` | list | - | deployment, kdk-deployment, krawler-cronjob | Secrets used to pull the image |
| `env` | object | - | deployment, kdk-deployment, krawler-cronjob | Environment variables. The names are converted to upper snake case: `dbUrl` becomes `DB_URL` |
| `rawEnv` | object | - | deployment, kdk-deployment, krawler-cronjob | Environment variables whose name is used as is |
| `affinity` | object | - | deployment, kdk-deployment, krawler-cronjob | Node and pod affinity rules |
| `dataVolume` | object | - | deployment, kdk-deployment, krawler-cronjob | Specification of the data volume. Evaluated as a template |
| `dataMountPath` | string | `/mnt/data`, `/data` for jobs | deployment, kdk-deployment, krawler-cronjob | Path where `dataVolume` is mounted |
| `dataSubPath` | string | - | deployment, kdk-deployment, krawler-cronjob | Path to mount within `dataVolume`. Evaluated as a template |
| `extraVolumes` | list | - | deployment, kdk-deployment, krawler-cronjob | Additional volumes |
| `extraVolumeMounts` | list | - | deployment, kdk-deployment, krawler-cronjob | Additional volume mounts of the container |
| `command` | list | - | deployment, kdk-deployment | Command of the container |
| `args` | list | - | deployment, kdk-deployment | Arguments of the container |
| `podSecurityContext` | object | - | deployment, kdk-deployment | Security context of the pod |
| `serviceAccount.create` | boolean | - | deployment, kdk-deployment | Uses a service account named after the release. The templates do not create it |
| `serviceAccount.name` | string | `default` | deployment, kdk-deployment | Service account of the pod |
| `strategy` | object | - | kdk-deployment | Update strategy of the deployment |
| `initContainers` | list | - | kdk-deployment | Additional init containers |
| `additionalConfig.configMap` | string | - | kdk-deployment | ConfigMap holding additional configuration files. Evaluated as a template |
| `additionalConfig.fileMapping` | object | - | kdk-deployment | Mount path of each file of the ConfigMap |
| `livenessEndpoint` | string | `/`, `/healthcheck` for KDK | deployment, kdk-deployment | HTTP path of the liveness probe |
| `livenessDelay` | integer | `60` | deployment, kdk-deployment | Delay before the first liveness probe, in seconds |
| `livenessPeriod` | integer | `60` | deployment, kdk-deployment | Period of the liveness probe, in seconds |
| `livenessTimeout` | integer | `1` | kdk-deployment | Timeout of the liveness probe, in seconds |
| `livenessFailureThreshold` | integer | `3` | kdk-deployment | Failures before the container restarts |
| `readinessDelay` | integer | `5` | deployment, kdk-deployment | Delay before the first readiness probe, in seconds |
| `readinessPeriod` | integer | `10` | deployment, kdk-deployment | Period of the readiness probe, in seconds |
| `readinessTimeout` | integer | `1` | deployment, kdk-deployment | Timeout of the readiness probe, in seconds |
| `readinessFailureThreshold` | integer | `3` | deployment, kdk-deployment | Failures before the pod is marked as not ready |
| `service.protocol` | string | `TCP` | service | Protocol of the service port |
| `service.extraPorts` | list | - | service | Additional ports. Evaluated as a template |
| `ingress.annotations` | object | - | ingress | Annotations added to the ingress. Evaluated as a template |
| `ingress.additionalHosts` | list | - | ingress | Additional hosts served by the ingress |
| `suspend` | boolean | `false` | krawler-cronjob | Suspends the job |
| `concurrency` | string | `Forbid` | krawler-cronjob | Concurrency policy of the job |
| `deadline` | integer | `3600` | krawler-cronjob | Maximum duration of a run, in seconds |
| `autoRemoveJobAfter` | integer | `172800` | krawler-cronjob | Delay before a finished job is removed, in seconds |
| `successfulJobsHistoryLimit` | integer | `1` | krawler-cronjob | Number of successful jobs to keep |
| `failedJobsHistoryLimit` | integer | `1` | krawler-cronjob | Number of failed jobs to keep |
| `securityContext` | object | `{"runAsNonRoot": true, "runAsUser": 1000}` | krawler-cronjob | Security context of the pod |

Some `values.yaml` files declare `commonLabel` or, for the jobs, `podSecurityContext`. The templates do not read these values: use `commonLabels` and `securityContext` instead.

### Secret references

An environment variable is read from a Secret when its value is an object:

```yaml
global:
  secret: my-secret
env:
  dbUrl:
    secret: ""
    key: ""
```

- `secret` is the name of the Secret. It defaults to `global.secret`, then to the release name.
- `key` is the key within the Secret. It defaults to the name of the variable in kebab case: `dbUrl` becomes `db-url`.

The Secret and the key must exist, otherwise the container does not start. To remove a reference that is not used, set it to `null` in the values.

### Helper templates

| Template | Description |
| --- | --- |
| `kargo.configMap.fromFolder`, `kargo.configMap.fromBinaryFolder` | ConfigMap built from the files of a folder |
| `kargo.secret.fromFolder` | Secret built from the files of a folder |
| `kargo.environment.render` | Environment variables built from `env` and `rawEnv` |
| `kargo.tplvalues.render` | Value evaluated as a template |
| `kargo.images.image`, `kargo.images.pullSecrets` | Image reference and pull secrets |
| `kargo.names.*`, `kargo.labels.*` | Names and labels of the resources |
| `kargo.envsubstConfig.*` | Init container and volume that run `envsubst` on a ConfigMap |
| `kargo.rcloneConfig.*` | Init container and volume that download an archive with rclone |

### Operation templates

These templates take a `context` and an `args` object. Their source files document the arguments.

| Template | Description |
| --- | --- |
| `kargo.mariadb-backup-restore-cronjobs`, `kargo.postgresql-backup-restore-cronjobs`, `kargo.mongodb-backup-restore-cronjobs` | Backup and restore jobs of a database instance |
| `kargo.mariadb-backup-restore-db-cronjobs`, `kargo.postgresql-backup-restore-db-cronjobs`, `kargo.mongodb-backup-restore-db-cronjobs` | Backup and restore jobs of a single database |
| `kargo.rclone-archiver-cronjob` | Archives data from a hot to a cold object storage |
| `kargo.filesystem-kleaner-cronjob`, `kargo.rclone-kleaner-cronjob` | Removes the old files of a filesystem or an object storage |
| `kargo.krestarter-cronjob` | Restarts workloads on a schedule |
| `kargo.volume-inspector-cronjob` | Suspended job used to inspect volumes |
| `kargo.e2e-tests-cronjob` | Runs end-to-end tests |

The restore jobs are suspended and must be started manually.

## Examples

Deploy a KDK-based service with its Service:

```yaml
# templates/deployment.yaml
{{- include "kargo.kdk-deployment" . }}
```

```yaml
# templates/service.yaml
{{- include "kargo.service" . }}
```
