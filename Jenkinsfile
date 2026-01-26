pipeline {
    agent any

    environment {
        REGISTRY   = "v2deploy.rtwohealthcare.com"
        IMAGE_NAME = "rtwo-api1"
        IMAGE_TAG  = "${BUILD_NUMBER}"
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    docker.build("${REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}")
                }
            }
        }

        stage('Push Image to Private Registry') {
            steps {
                script {
                    docker.withRegistry(
                        "https://${REGISTRY}",
                        "docker-registry-creds"   // 🔑 REQUIRED
                    ) {
                        docker.image("${REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}").push()
                        docker.image("${REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}").push("latest")
                    }
                }
            }
        }
    }

    post {
        success {
            echo "✅ Image pushed successfully"
        }
        failure {
            echo "❌ Pipeline failed"
        }
    }
}
