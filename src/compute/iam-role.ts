import * as aws from "@pulumi/aws";

export const ec2Role = new aws.iam.Role("codeit-ec2-role", {
  assumeRolePolicy: JSON.stringify({
    Version: "2012-10-17",
    Statement: [
      {
        Effect: "Allow",
        Principal: { Service: "ec2.amazonaws.com" },
        Action: "sts:AssumeRole",
      },
    ],
  }),
});

new aws.iam.RolePolicyAttachment("codeit-ssm-core", {
  role: ec2Role.name,
  policyArn: "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore",
});

export const ec2Profile = new aws.iam.InstanceProfile("codeit-ec2-profile", {
  role: ec2Role.name,
});
