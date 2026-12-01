import * as aws from "@pulumi/aws";

export const vpc = new aws.ec2.Vpc("codeit-vpc", {
  cidrBlock: "10.30.0.0/16",
  enableDnsSupport: true,
  enableDnsHostnames: true,
  tags: { Name: "codeit-vpc" },
});

export const vpcId = vpc.id;
