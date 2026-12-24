#!/bin/bash
# Installs Docker, Node.js 24, Java 21, Jenkins and Ansible on Ubuntu 24.04
set -e
#areejfatima admin password usernam AreejFatimaX
# 2 GB swap so the instance does not run out of memory
if [ ! -f /swapfile ]; then
  sudo fallocate -l 2G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
fi

sudo apt update
sudo apt install -y docker.io git curl wget fontconfig openjdk-21-jre ansible-core

# Node.js 24 (Jenkins needs it for npm ci and npm test)
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt install -y nodejs

# Jenkins LTS
sudo mkdir -p /etc/apt/keyrings
sudo wget -O /etc/apt/keyrings/jenkins-keyring.asc https://pkg.jenkins.io/debian-stable/jenkins.io-2026.key
echo "deb [signed-by=/etc/apt/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list
sudo apt update
sudo apt install -y jenkins

# Let Jenkins and the ubuntu user run docker commands
sudo usermod -aG docker jenkins
sudo usermod -aG docker ubuntu
sudo systemctl enable --now docker jenkins
sudo systemctl restart jenkins

echo "Versions:"
docker --version
node --version
java -version
systemctl is-active docker jenkins
