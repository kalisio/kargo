# mongodb-operated

Deploys a [MongoDB](https://www.mongodb.com/) replica set managed by the [MongoDB operator](https://github.com/mongodb/mongodb-kubernetes/). The chart creates a `MongoDBCommunity` resource named after `nameOverride` or `<release>-mongodb-operated`. Users authenticate with SCRAM.

## Prerequisites

- The [MongoDB operator](https://github.com/mongodb/mongodb-kubernetes/) installed in the cluster.
- The Secrets holding the user passwords.
- [cert-manager](https://cert-manager.io/), when `security.tls.enabled` is `true`.

## Installation

```bash
helm install my-release oci://harbor.portal.kalisio.com/kalisio/helm/mongodb-operated -f values.yaml
```

## Configuration

| Value | Type | Default | Description |
| --- | --- | --- | --- |
| `replicaCount` | integer | `1` | Number of members of the replica set |
| `externalAccess.enabled` | boolean | `false` | Creates one NodePort service per replica |
| `externalAccess.nodePorts` | list | `[]` | Node ports of the services, one per replica, for example `[30017, 30018, 30019]` |
| `nameOverride` | string | `""` | Name of the `MongoDBCommunity` resource |
| `security.tls.enabled` | boolean | `false` | Enables TLS and creates a cert-manager certificate |
| `security.tls.certName` | string | `mongodb-external-cert` | Name of the certificate |
| `security.tls.secretName` | string | `""` | Secret where the certificate is stored. Required when TLS is enabled |
| `security.tls.dnsNames` | list | `[]` | DNS names of the certificate |
| `security.tls.issuer.name` | string | `root-ca-issuer` | cert-manager issuer |
| `security.tls.issuer.kind` | string | `ClusterIssuer` | Kind of the issuer |
| `security.tls.duration` | string | `""` | Duration of the certificate. Defaults to `90d` |
| `security.tls.renewBeforePercentage` | string | `""` | Percentage of the duration before renewal. Defaults to `10` |
| `version` | string | `""` | MongoDB version. Defaults to the chart `appVersion` |
| `image.pullPolicy` | string | `IfNotPresent` | Pull policy of the images. The operator manages the image repository |
| `imagePullSecrets` | list | `[]` | Secrets used to pull the images from a private registry |
| `podAnnotations` | object | `{}` | Annotations added to the pods |
| `affinity` | object | `{}` | Node and pod affinity rules |
| `serviceAccount.create` | boolean | `false` | Creates the service accounts and roles required by the operator. Enable it only once per namespace |
| `serviceAccount.automount` | boolean | `true` | Mounts the API credentials of the service accounts |
| `serviceAccount.annotations` | object | `{}` | Annotations added to the service accounts |
| `resources.limits` | object | `{}` | Resource limits of the `mongod` container |
| `resources.requests` | object | `{}` | Resource requests of the `mongod` container |
| `agent.resources.limits.cpu` | string | `1` | CPU limit of the agent |
| `agent.resources.limits.memory` | string | `512Mi` | Memory limit of the agent |
| `agent.resources.requests.cpu` | string | `50m` | CPU request of the agent |
| `agent.resources.requests.memory` | string | `100Mi` | Memory request of the agent |
| `pvc.data.storageClass` | string | `""` | Storage class of the data volume |
| `pvc.data.size` | string | `10Gi` | Size of the data volume |
| `users` | string | `null` | [Users](https://github.com/mongodb/mongodb-kubernetes/blob/master/docs/mongodbcommunity/users.md#modify-the-mongodbcommunity-resource) of the database. Required |
| `extraVolumeMounts` | list | `[]` | Additional volume mounts of the `mongod` container |
| `extraVolumeClaimTemplates` | list | `[]` | Additional volume claim templates |
| `mongodbEnv` | object | `{}` | Environment variables of the `mongod` container, as a list |
| `replicaSetHorizons` | list | - | Horizons of the replica set, used by the external connections |

## Examples

Create a replica set of 3 members with one user:

```yaml
replicaCount: 3
pvc:
  data:
    size: 20Gi
users:
  - name: geo
    db: admin
    passwordSecretRef:
      name: geo-password
    roles:
      - name: readWrite
        db: geodata
    scramCredentialsSecretName: geo-scram
```

## Upgrade

```bash
helm upgrade my-release oci://harbor.portal.kalisio.com/kalisio/helm/mongodb-operated -f values.yaml
```

## Uninstallation

```bash
helm uninstall my-release
```

The data volumes come from the volume claim templates of a StatefulSet: check the remaining PersistentVolumeClaims before removing them, as they hold the data. The Secrets of the users are not removed.
