import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";
import { databaseSecurityGroup } from "./security-group";
import { subnetGroup } from "./subnet-group";

const config = new pulumi.Config();

const database = new aws.rds.Instance("codeit-postgres", {
  engine: "postgres",
  engineVersion: "18",
  instanceClass: "db.t4g.micro",
  allocatedStorage: 20,
  storageType: "gp3",
  storageEncrypted: true,
  dbName: "appdb",
  username: "appadmin",
  password: config.requireSecret("dbPassword"),
  dbSubnetGroupName: subnetGroup.name,
  vpcSecurityGroupIds: [databaseSecurityGroup.id],
  publiclyAccessible: false,
  skipFinalSnapshot: true,
});

export const databaseEndpoint = database.address;
