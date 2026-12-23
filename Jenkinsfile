pipeline {
    agent any
    stages {
        stage('Build') {
            steps { sh 'cd backend && npm install' }
        }
        stage('Automated Tests') {
            steps { sh 'cd backend && npm test' }
        }
        stage('Docker Build and Push') {
            steps {
                sh 'docker build -t YOUR_DOCKERHUB_USERNAME/booknest-frontend:latest ./frontend'
                sh 'docker build -t YOUR_DOCKERHUB_USERNAME/booknest-backend:latest ./backend'
                sh 'docker build -t YOUR_DOCKERHUB_USERNAME/booknest-database:latest ./database'
                sh 'docker push YOUR_DOCKERHUB_USERNAME/booknest-frontend:latest'
                sh 'docker push YOUR_DOCKERHUB_USERNAME/booknest-backend:latest'
                sh 'docker push YOUR_DOCKERHUB_USERNAME/booknest-database:latest'
            }
        }
        stage('Deploy to Kubernetes') {
            steps { sh 'kubectl apply -f k8s/' }
        }
    }
}
