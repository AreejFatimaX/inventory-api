pipeline {
    agent any

    environment {
        IMAGE = 'inventory-api'
        CONTAINER = 'inventory-api'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER .'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker rm -f $CONTAINER || true'
                sh 'docker run -d --name $CONTAINER --restart unless-stopped -p 3000:3000 $IMAGE:$BUILD_NUMBER'
                sh 'curl --fail --silent --retry 10 --retry-delay 2 --retry-all-errors http://localhost:3000/health'
            }
        }
    }

    post {
        success { echo 'Deployment successful' }
        failure { echo 'Pipeline failed: a failed stage stops every stage after it' }
    }
}
