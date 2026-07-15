import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const client = new S3Client({ region: process.env.AWS_REGION });
const BUCKET = process.env.S3_BUCKET;

export async function createUploadUrl({ tenantId, key, contentType }) {
  const namespacedKey = `${tenantId}/${key}`;
  const command = new PutObjectCommand({ Bucket: BUCKET, Key: namespacedKey, ContentType: contentType });
  const url = await getSignedUrl(client, command, { expiresIn: 300 });
  return { url, key: namespacedKey };
}

export async function createDownloadUrl({ key }) {
  const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
  return getSignedUrl(client, command, { expiresIn: 300 });
}
