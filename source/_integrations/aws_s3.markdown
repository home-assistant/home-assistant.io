---
title: AWS S3
description: Instructions on how to set up AWS S3 bucket to be used as a backup location.
ha_release: 2025.5
ha_category:
  - Backup
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_domain: aws_s3
ha_codeowners:
  - '@tomasbedrich'
ha_integration_type: service
ha_quality_scale: bronze
ha_platforms:
  - diagnostics
  - sensor
---

The **AWS S3** {% term integration %} allows you to use [AWS S3](https://aws.amazon.com/s3/) bucket with Home Assistant Backups.

## Prerequisites

{% important %}
This integration is specifically designed to work **only with Amazon AWS S3** and not with third-party storage providers that claim S3 API compatibility. Third-party providers like Wasabi, DigitalOcean Spaces, Backblaze B2, Infomaniak, and others are not supported.
{% endimportant %}

This integration requires an existing S3 bucket and AWS credentials that have access to that bucket. Those credentials usually come from an IAM user you create for this purpose. If Home Assistant itself runs on AWS, you can instead rely on the role attached to the instance or container it runs on, and skip creating an access key entirely — see [using default AWS credentials](#using-default-aws-credentials).

For security reasons, it is strongly recommended to scope the IAM policy as narrowly as possible to only the required operations and resources.

{% details "Create a new S3 bucket" %}

1. Log in to the [AWS Management Console](https://console.aws.amazon.com/).
1. Navigate to **S3** from the Services menu.
1. Click **Create bucket**.
1. Choose a unique **bucket name** (for example, `home-assistant-backups-123456`).
1. Select your preferred AWS **region** (for example, `eu-central-1`).
1. Adjust the settings:
   - ✅ **Block all public access** (enabled by default, recommended)
   - ⚠️ **Enable Bucket Versioning** (optional). This lets you recover backups after Home Assistant deletes them, but it **can increase storage costs**. Disable this to allow permanent deletion based on retention settings.
1. Click **Create bucket**.

Make a note of the bucket name — you’ll need it later.

{% enddetails %}

{% details "Create an IAM user" %}

To create a new IAM user that can access the S3 bucket:

1. Go to **IAM > Users** in the AWS Management Console.
1. Click **Add users**.
1. Use a name like `home-assistant-backup`.
1. Check **Access key - Programmatic access** only.
1. Click **Next: Permissions**.

Now, let's create and attach a custom IAM policy to give the user the necessary permissions to the bucket:

1. Click **Create policy**, go to the **JSON** tab, and paste the following (replace `YOUR_BUCKET_NAME`):

    ```json
    {
      "Version": "2012-10-17",
      "Statement": [
        {
          "Sid": "AllowS3BackupOperations",
          "Effect": "Allow",
          "Action": [
            "s3:ListBucket",
            "s3:GetObject",
            "s3:PutObject",
            "s3:DeleteObject",
            "s3:AbortMultipartUpload"
          ],
          "Resource": [
            "arn:aws:s3:::YOUR_BUCKET_NAME",
            "arn:aws:s3:::YOUR_BUCKET_NAME/*"
          ]
        }
      ]
    }
    ```

1. Name the policy (for example, `HomeAssistantS3Policy`) and create it.
1. Return to the user creation wizard and attach the new policy.
1. Complete the user setup.
1. Save the **Access Key ID** and **Secret Access Key** — you'll need these when setting up the AWS S3 integration in Home Assistant.

{% enddetails %}

{% note %}

- Avoid using credentials for your AWS root account or IAM users that have more permissions than is necessary.
- By limiting credentials to a specific bucket, you reduce risk and help keep your AWS account secure.

{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Use default AWS credentials:
  description: "Resolve the credentials from the environment Home Assistant runs in instead of storing an access key. See [using default AWS credentials](#using-default-aws-credentials)."
Access Key ID:
  description: "The access key ID for your AWS S3 account. Leave empty when using the default AWS credentials."
Secret Access Key:
  description: "The secret access key for your AWS S3 account. Leave empty when using the default AWS credentials."
Bucket Name:
  description: "S3 bucket name to store the backups. Bucket must already exist and be writable by the provided credentials."
Endpoint URL:
  description: "Endpoint URL provided to [Boto3 Session](https://boto3.amazonaws.com/v1/documentation/api/latest/reference/core/session.html). Region-specific [AWS S3 endpoints](https://docs.aws.amazon.com/general/latest/gr/s3.html) are available in their documentation. Defaults to `https://s3.eu-central-1.amazonaws.com/`."
Prefix:
  description: "Optional path prefix within the S3 bucket where backups will be stored. For example, `home-assistant` will store backups in `s3://bucket-name/home-assistant/`. This is useful for organizing backups when using the same bucket for multiple purposes. Leading and trailing slashes will be automatically removed."
{% endconfiguration_basic %}

## Setting up the AWS S3 integration in Home Assistant

1. In Home Assistant, go to **{% my integrations title="Settings > Devices & services" %}**.
1. Select **Add Integration** and search for **AWS S3**.
1. Enter the following details:
   - Whether to use the default AWS credentials. Leave this off unless Home Assistant runs on AWS infrastructure that provides credentials of its own
   - Access Key ID and Secret Access Key from the IAM user. Leave both empty if you enabled the default AWS credentials
   - Your bucket name
   - The region endpoint (for example, `https://s3.eu-central-1.amazonaws.com/`)
   - The optional prefix (path inside the bucket for organizing backups; you can leave this empty)

The integration will test the connection and confirm access to your S3 bucket.

## Using default AWS credentials

If Home Assistant runs on AWS infrastructure, such as an EC2 instance or an ECS task, you can avoid storing an access key altogether. Enable **Use default AWS credentials** and leave both key fields empty. Boto3 then resolves the credentials itself, using its [default credential chain](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/credentials.html), which looks at:

- The `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` and, when the credentials are temporary, `AWS_SESSION_TOKEN` environment variables
- A shared credentials or config file, such as `~/.aws/credentials`
- The IAM role attached to an EC2 instance, through the instance metadata service
- The role attached to an ECS task, or to an EKS pod through EKS Pod Identity or IAM roles for service accounts (IRSA)

Grant the bucket access to that role using the same policy as above, instead of attaching it to an IAM user. Nothing credential-related is stored in Home Assistant: temporary credentials are fetched when needed and kept in memory. Revoking access means changing the policy of the role instead of rotating a key; as with any IAM change, it takes a moment to propagate, and credentials handed out before then stay valid until they expire, which for temporary credentials is a matter of hours at most.

The role is assigned on the AWS side, not in Home Assistant:

- **EC2**: create a role trusted by `ec2.amazonaws.com`, attach the policy to it, then assign the role to the instance (AWS console: **Actions** > **Security** > **Modify IAM role**). A running instance picks the role up without a reboot, though it can take a minute to show up; if the integration was added before the role existed, reload it.
- **ECS**: attach the policy to the task role in the task definition, not to the task execution role.
- **EKS**: attach the policy to the role used by pod identity or IRSA, and make sure the service account is associated with it.

{% note %}

This option only works if the environment actually provides credentials. If nothing in the chain returns any, the integration reports that the bucket cannot be accessed. When the credential source is temporarily unreachable, Home Assistant keeps retrying setup instead of leaving the integration failed.

{% endnote %}

## Organizing backups with the prefix option

The optional prefix option allows you to organize your backups within a specific path inside your S3 bucket. This is useful when you want to:

- Store backups in a dedicated path (for example, `home-assistant/backups/`)
- Use the same S3 bucket for multiple purposes
- Manage multiple Home Assistant instances with separate backup paths

### Examples

#### Without prefix

Backups are stored at the root of your bucket:

```txt
s3://my-bucket/
├── backup-2025-02-01.tar
├── backup-2025-02-01.metadata.json
├── backup-2025-02-02.tar
└── backup-2025-02-02.metadata.json
```

#### With prefix `home-assistant`

Backups are stored in a path prefix:

```txt
s3://my-bucket/home-assistant/
├── backup-2025-02-01.tar
├── backup-2025-02-01.metadata.json
├── backup-2025-02-02.tar
└── backup-2025-02-02.metadata.json
```

#### With nested prefix `backups/home-assistant`

Backups are stored in nested prefixes:

```txt
s3://my-bucket/backups/home-assistant/
├── backup-2025-02-01.tar
├── backup-2025-02-01.metadata.json
├── backup-2025-02-02.tar
└── backup-2025-02-02.metadata.json
```

The prefix is automatically normalized, so you can enter it with or without leading/trailing slashes. For example, `home-assistant`, `/home-assistant`, and `home-assistant/` all work the same way.

## Sensors

The integration provides the following sensor, which is updated every 6 hours:

- **Total size of backups**: The combined size of all Home Assistant backups stored in the configured S3 bucket for this Home Assistant installation.

## Known limitations

The AWS S3 integration has the following limitations:

### No support for third-party S3 API compatible providers

This integration is designed to work only with the official Amazon AWS S3 service. Despite claims of S3 API compatibility, third-party storage providers like Wasabi, DigitalOcean Spaces, Backblaze B2, Infomaniak, OVH Cloud, and others have often proven to be incompatible. Even when they appear to work initially, they cannot guarantee ongoing compatibility with this AWS S3 integration in the future.

## Removing the integration

This integration follows standard integration removal. No extra steps are required.

{% include integrations/remove_device_service.md %}
