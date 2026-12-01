import * as aws from "@pulumi/aws";
import { publicSubnet } from "../network";
import { ec2Profile } from "./iam-role";
import { ec2SecurityGroup } from "./security-group";

const amazonLinux = aws.ec2.getAmiOutput({
  owners: ["amazon"],
  mostRecent: true,
  filters: [{ name: "name", values: ["al2023-ami-2023.*-x86_64"] }],
});

const webServerScript = `#!/bin/bash
mkdir -p /var/www
echo "Hello from codeit-ec2" > /var/www/index.html
systemd-run --unit=codeit-web /usr/bin/python3 -m http.server 80 --directory /var/www
`;

const instance = new aws.ec2.Instance("codeit-ec2", {
  ami: amazonLinux.id,
  instanceType: "t3.micro",
  subnetId: publicSubnet.id,
  vpcSecurityGroupIds: [ec2SecurityGroup.id],
  iamInstanceProfile: ec2Profile.name,
  associatePublicIpAddress: true,
  rootBlockDevice: { volumeType: "gp3", volumeSize: 8 },
  userData: webServerScript,
});

export const instanceId = instance.id;
