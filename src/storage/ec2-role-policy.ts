import * as aws from "@pulumi/aws";
import { ec2Role } from "../compute";
import { bucket } from "./bucket";

new aws.iam.RolePolicy("codeit-ec2-s3-policy", {
  role: ec2Role.name,
  policy: bucket.arn.apply((bucketArn) =>
    JSON.stringify({
      Version: "2012-10-17",
      Statement: [
        { Effect: "Allow", Action: ["s3:ListBucket"], Resource: [bucketArn] },
        {
          Effect: "Allow",
          Action: ["s3:GetObject", "s3:PutObject"],
          Resource: [`${bucketArn}/*`],
        },
      ],
    }),
  ),
});
