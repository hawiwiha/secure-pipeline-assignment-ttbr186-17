provider "aws" {
  region = "us-east-1"
}

resource "aws_security_group" "web" {
  #checkov:skip=CKV2_AWS_5:Group is attached to instances defined in another module
  name        = "web-sg"
  description = "Web security group"

  ingress {
    description = "SSH from the admin network only"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/24"]
  }
}