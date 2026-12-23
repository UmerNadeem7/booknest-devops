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
                sh 'docker build -t umernadeem17/booknest-frontend:latest ./frontend'
                sh 'docker build -t umernadeem17/booknest-backend:latest ./backend'
                sh 'docker build -t umernadeem17/booknest-database:latest ./database'
                sh 'docker push umernadeem17/booknest-frontend:latest'
                sh 'docker push umernadeem17/booknest-backend:latest'
                sh 'docker push umernadeem17/booknest-database:latest'
            }
        }
        stage('Deploy to Kubernetes') {
            steps { sh 'kubectl apply -f k8s/' }
        }
    }
}
