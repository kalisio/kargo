# postgresql-operated

Deploys a [PostgreSQL](https://www.postgresql.org/) or PostGIS cluster managed by the [CloudNativePG](https://cloudnative-pg.io/) (CNPG) operator, with optional S3 backups through the [barman-cloud plugin](https://cloudnative-pg.io/plugin-barman-cloud/docs/).

The cluster is named `<release>-postgresql-operated` and is reachable through three services: `<cluster>-rw` (primary instance), `<cluster>-ro` (replicas only) and `<cluster>-r` (any instance). With a single replica, use the `-rw` service.

## Prerequisites

- The [CloudNativePG operator](https://cloudnative-pg.io/) installed in the cluster.
- The [barman-cloud plugin](https://cloudnative-pg.io/plugin-barman-cloud/docs/) installed in the cluster and a Secret holding the S3 credentials, when `barmanCloud.enabled` is `true`.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/postgresql-operated -f values.yaml
```

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `global` | object | `{}` | Global values. `global.secret` is the default Secret of the S3 credentials |
| `nameOverride` | string | `""` | Name used in the labels instead of the chart name. The name of the cluster does not change |
| `image.registry` | string | `ghcr.io/cloudnative-pg` | Image registry |
| `image.name` | string | `postgresql` | Image name: `postgresql` or `postgis` |
| `image.version` | string | `""` | Image tag. Defaults to the chart `appVersion`. Use a precise minor version, never a floating tag |
| `image.pullSecrets` | list | `[]` | Secrets used to pull the image from a private registry |
| `image.pullPolicy` | string | `IfNotPresent` | Image pull policy |
| `replicaCount` | integer | `1` | Number of instances |
| `podAnnotations` | object | `{}` | Annotations added to the resources of the cluster |
| `bootstrap.initdb.database` | string | `app` | Database created with the cluster |
| `bootstrap.initdb.owner` | string | `app` | Owner of the database |
| `ownerCredentials.password` | string | `""` | Password of the database owner. When empty, CNPG generates one in the `<cluster>-app` Secret |
| `externalClusters` | list | `[]` | [Other servers](https://cloudnative-pg.io/docs/1.28/cloudnative-pg.v1#externalcluster) used as a source by an import or a recovery |
| `postgresql` | object | `{}` | Custom [PostgreSQL configuration](https://cloudnative-pg.io/docs/1.28/postgresql_conf) |
| `managed` | object | `{}` | [Roles](https://cloudnative-pg.io/docs/1.28/declarative_role_management) managed declaratively |
| `databases` | list | `[]` | Additional [databases](https://cloudnative-pg.io/docs/1.28/declarative_database_management) managed declaratively |
| `superuserSecretName` | string | `""` | Secret holding the superuser credentials. Enables the superuser access when set |
| `storage.size` | string | `1Gi` | Size of the volume. Other [storage](https://cloudnative-pg.io/docs/1.28/storage) fields are supported |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `resources` | object | `{}` | Resource requests and limits |
| `primaryUpdateStrategy` | string | `""` | [Update strategy](https://cloudnative-pg.io/docs/1.28/rolling_update) of the primary instance: `unsupervised` or `supervised` |
| `primaryUpdateMethod` | string | `""` | Update method of the primary instance: `restart` or `switchover`, which requires several replicas |
| `barmanCloud.enabled` | boolean | `false` | Enables the continuous archiving and the backups to an S3 object store |
| `barmanCloud.objectStoreName` | string | `""` | Name of the `ObjectStore`. Defaults to `<cluster>-backup` |
| `barmanCloud.endpointURL` | string | `https://s3.gra.cloud.ovh.net` | S3 endpoint |
| `barmanCloud.region` | string | `gra` | S3 region. Required by OVH |
| `barmanCloud.destinationPath` | string | `""` | Base path of the backups. Defaults to `s3://cnpg-backups/<namespace>` |
| `barmanCloud.serverName` | string | `""` | Folder of the cluster in the object store. Defaults to the cluster name |
| `barmanCloud.s3Secret` | string | `""` | Secret holding the S3 credentials. Defaults to `global.secret`, then to the release name |
| `barmanCloud.accessKeyIdKey` | string | `ovh-s3-access-key` | Key of the S3 access key |
| `barmanCloud.secretAccessKeyKey` | string | `ovh-s3-secret-access-key` | Key of the S3 secret access key |
| `barmanCloud.retentionPolicy` | string | `7d` | Recovery window, for example `7d`, `4w` or `3m` |
| `barmanCloud.compression` | string | `gzip` | Compression of the backups and WAL files |
| `barmanCloud.scheduledBackup.enabled` | boolean | `true` | Creates the scheduled backup |
| `barmanCloud.scheduledBackup.schedule` | string | `0 0 2 * * *` | Schedule in UTC, with 6 fields: seconds come first |
| `barmanCloud.scheduledBackup.immediate` | boolean | `true` | Takes a backup as soon as the schedule is created |
| `barmanCloud.scheduledBackup.backupOwnerReference` | string | `self` | Owner of the backups: `self`, `cluster` or `none` |
| `backup` | object | `{}` | Legacy in-tree [backup](https://cloudnative-pg.io/docs/1.28/cloudnative-pg.v1#backupconfiguration), deprecated since CNPG 1.26. It cannot be used together with `barmanCloud` |
| `plugins` | list | `[]` | Additional [plugins](https://cloudnative-pg.io/docs/1.28/cloudnative-pg.v1#pluginconfiguration) |

## Examples

Create a PostGIS database backed up every day to an S3 bucket:

```yaml
global:
  secret: my-secret
image:
  name: postgis
  version: 17-3.6-standard-trixie
bootstrap:
  initdb:
    database: geodata
    owner: geo
storage:
  size: 10Gi
barmanCloud:
  enabled: true
```

Restore a cluster from its backups:

```yaml
bootstrap:
  recovery:
    source: origin
externalClusters:
  - name: origin
    plugin:
      name: barman-cloud.cloudnative-pg.io
      parameters:
        barmanObjectName: geodata-postgresql-operated-backup
        serverName: geodata-postgresql-operated
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/postgresql-operated -f values.yaml
```

The `bootstrap` values are only used when the cluster is created. To add databases or roles afterwards, use `databases` and `managed.roles`.

## Uninstallation

```bash
helm uninstall my-release
```

Uninstalling the release deletes the CNPG cluster. Make sure that a backup exists before. The backups stored in the object store are not removed.
