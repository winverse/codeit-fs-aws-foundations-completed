import * as aws from "@pulumi/aws";
import { privateSubnetA, privateSubnetC } from "../network";

export const subnetGroup = new aws.rds.SubnetGroup("codeit-db-subnets", {
  subnetIds: [privateSubnetA.id, privateSubnetC.id],
});
