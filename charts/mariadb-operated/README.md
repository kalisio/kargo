# mariadb-operated

Deploys a [MariaDB](https://mariadb.org/) database managed by the [MariaDB operator](https://github.com/mariadb-operator/mariadb-operator). The chart creates a `MariaDB` resource and, when `backup` is set, a `Backup` resource.

The `MariaDB` resource, and the host to connect to, are named after `nameOverride` or `<release>-mariadb-operated`.

## Prerequisites

- The [MariaDB operator](https://github.com/mariadb-operator/mariadb-operator) installed in the cluster.
- A Secret holding the root and user passwords.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/mariadb-operated -f values.yaml
```

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `nameOverride` | string | `""` | Name of the `MariaDB` resource |
| `dbRootPasswordSecretName` | string | `""` | Secret holding the root password. Defaults to `app-secret` |
| `dbName` | string | `""` | Database created on the first start. Defaults to `myapp` |
| `dbUserName` | string | `""` | User granted all privileges on the database. Defaults to `user` |
| `dbUserPasswordSecretName` | string | `""` | Secret holding the user password. Defaults to `app-secret` |
| `dbUserPasswordSecretKey` | string | `""` | Key of the user password. Defaults to `app-secret-userpassword-key` |
| `imagePullSecrets` | list | `[]` | Secrets used to pull the images from a private registry |
| `imagePullPolicy` | string | `IfNotPresent` | Image pull policy |
| `labels` | object | `{}` | Labels added to the pods |
| `annotations` | object | `{}` | Annotations added to the pods |
| `storage.size` | string | `1Gi` | Size of the volume. Other [storage](https://github.com/mariadb-operator/mariadb-operator/blob/main/docs/api_reference.md#storage) fields are supported |
| `metrics.enabled` | boolean | `false` | Enables the metrics. Other [metrics](https://github.com/mariadb-operator/mariadb-operator/blob/main/docs/api_reference.md#mariadbmetrics) fields are supported |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `resources` | object | `{}` | Resource requests and limits |
| `backup` | object | `{}` | Specification of the [`Backup`](https://github.com/mariadb-operator/mariadb-operator/blob/main/docs/logical_backup.md#backup-cr) resource. No backup is created when empty |
| `dbRootPasswordSecretKey` | string | - | Key of the root password. Defaults to `app-secret-rootpassword-key` |
| `imageName` | string | - | Official MariaDB image to use, as `image:tag`. Defaults to `mariadb` |

## Examples

Create a database with the passwords stored in the `db-credentials` Secret:

```yaml
dbName: geodata
dbUserName: geo
dbRootPasswordSecretName: db-credentials
dbRootPasswordSecretKey: root-password
dbUserPasswordSecretName: db-credentials
dbUserPasswordSecretKey: user-password
storage:
  size: 8Gi
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/mariadb-operated -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The operator manages the database volume: check the remaining PersistentVolumeClaims before removing them, as they hold the data. The Secrets are not removed.
