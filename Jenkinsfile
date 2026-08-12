pipeline {
    agent any

    environment {
        DOCKERHUB_USER  = 'blaze45'
        IMAGE_NAME      = 'food-business'
        IMAGE_TAG       = "${env.BUILD_NUMBER}"
        IMAGE_FULL      = "${DOCKERHUB_USER}/${IMAGE_NAME}:${IMAGE_TAG}"
        DOCKERHUB_CREDS = credentials('dockerhub-creds')
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t ${IMAGE_FULL} ."
            }
        }

        stage('Push to Docker Hub') {
            steps {
                sh """
                    echo "${DOCKERHUB_CREDS_PSW}" | docker login -u "${DOCKERHUB_CREDS_USR}" --password-stdin
                    docker push ${IMAGE_FULL}
                """
            }
        }
    }

    post {
        success {
            echo "Pushed ${IMAGE_FULL} to Docker Hub."
        }
        failure {
            echo "Pipeline failed — check the stage logs above."
        }
    }
}