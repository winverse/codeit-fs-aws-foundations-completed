import * as aws from "@pulumi/aws";
import { internetGateway } from "./internet-gateway";
import { publicSubnet } from "./subnets";
import { vpc } from "./vpc";

const publicRouteTable = new aws.ec2.RouteTable("codeit-public-rt", {
  vpcId: vpc.id,
  routes: [{ cidrBlock: "0.0.0.0/0", gatewayId: internetGateway.id }],
  tags: { Name: "codeit-public-rt" },
});

new aws.ec2.RouteTableAssociation("codeit-public-a-assoc", {
  subnetId: publicSubnet.id,
  routeTableId: publicRouteTable.id,
});
