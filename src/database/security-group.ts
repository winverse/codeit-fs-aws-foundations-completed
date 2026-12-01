import * as aws from "@pulumi/aws";
import { ec2SecurityGroup } from "../compute";
import { vpc } from "../network";

export const databaseSecurityGroup = new aws.ec2.SecurityGroup("codeit-db-sg", {
  vpcId: vpc.id,
  ingress: [
    {
      protocol: "tcp",
      fromPort: 5432,
      toPort: 5432,
      securityGroups: [ec2SecurityGroup.id],
    },
  ],
});
