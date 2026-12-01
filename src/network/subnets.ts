import * as aws from "@pulumi/aws";
import { vpc } from "./vpc";

export const publicSubnet = new aws.ec2.Subnet("codeit-public-a", {
  vpcId: vpc.id,
  cidrBlock: "10.30.0.0/24",
  availabilityZone: "ap-northeast-2a",
  tags: { Name: "codeit-public-a" },
});

export const privateSubnetC = new aws.ec2.Subnet("codeit-private-c", {
  vpcId: vpc.id,
  cidrBlock: "10.30.10.0/24",
  availabilityZone: "ap-northeast-2c",
  tags: { Name: "codeit-private-c" },
});

export const privateSubnetA = new aws.ec2.Subnet("codeit-private-a", {
  vpcId: vpc.id,
  cidrBlock: "10.30.11.0/24",
  availabilityZone: "ap-northeast-2a",
  tags: { Name: "codeit-private-a" },
});
