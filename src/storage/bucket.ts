import * as aws from "@pulumi/aws";

export const bucket = new aws.s3.Bucket("codeit-bucket", {
  forceDestroy: true,
});

new aws.s3.BucketVersioning("codeit-bucket-versioning", {
  bucket: bucket.id,
  versioningConfiguration: { status: "Enabled" },
});

new aws.s3.BucketPublicAccessBlock("codeit-bucket-public-access-block", {
  bucket: bucket.id,
  blockPublicAcls: true,
  blockPublicPolicy: true,
  ignorePublicAcls: true,
  restrictPublicBuckets: true,
});

export const bucketName = bucket.id;
