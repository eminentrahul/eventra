terraform { required_providers { aws = { source = "hashicorp/aws", version = "~> 5.0" } } }
variable "region" { default = "ap-south-1" }
provider "aws" { region = var.region }
# Provision: VPC, EKS, RDS Postgres, ElastiCache Redis, Amazon MQ, S3+CloudFront, Secrets Manager.
# Use official modules (terraform-aws-modules/*) per environment; state in S3 + DynamoDB lock.
