import * as aws from "@pulumi/aws";
import { vpc } from "../network";

export const ec2SecurityGroup = new aws.ec2.SecurityGroup("codeit-ec2-sg", {
  vpcId: vpc.id,
  egress: [
    { protocol: "-1", fromPort: 0, toPort: 0, cidrBlocks: ["0.0.0.0/0"] },
  ],
});
