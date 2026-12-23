# BookNest - Library Management System

Student: YOUR NAME
Reg. No.: YOUR REG NO
Section: YOUR SECTION
Course: CSC418 DevOps for Cloud Computing

A very simple 3-tier library app: HTML/CSS/JS + Nginx frontend,
Node.js + Express backend, PostgreSQL database. You can list books,
add a book, delete a book, and search books.

## How it works
Browser -> Frontend (Nginx) -> /api -> Backend (Express) -> PostgreSQL.
Nginx forwards /api/ requests to backend:5000. The backend reads and
writes the books table in PostgreSQL.

## 1. Run with Docker Compose (Section A)
Start Docker Desktop, then in this folder:
    docker compose up --build
    docker compose ps
Open http://localhost:8082
Stop with Ctrl+C, then: docker compose down

Ports: frontend 8082, backend 5002, database 5433.
Database data is saved in the db-data volume.

## 2. GitHub + CI/CD (Section B)
1. Create a GitHub repository and push this BookNest folder's contents
   (the .github folder must be at the repository root).
2. Docker Hub: create an access token.
3. GitHub repo -> Settings -> Secrets and variables -> Actions -> add:
   DOCKERHUB_USERNAME = your Docker Hub username
   DOCKERHUB_TOKEN = your Docker Hub token
4. Push to main. The pipeline runs 4 stages: Build, Automated Tests,
   Docker Build and Push, Deploy to Kubernetes.
Note: the deploy stage verifies the Kubernetes files and prints the
kubectl commands, because GitHub cannot reach your local Docker Desktop
cluster. You run kubectl apply on your own laptop (step 3).

## 3. Kubernetes (Section C)
First replace YOUR_DOCKERHUB_USERNAME in k8s/*.yaml and Jenkinsfile
with your real Docker Hub username. Enable Kubernetes in Docker Desktop.
    kubectl apply -f k8s/
    kubectl get pods -n booknest
    kubectl get svc -n booknest
    kubectl port-forward -n booknest svc/frontend 30082:80
Keep port-forward running and open http://localhost:30082

## 4. Selenium tests (Section D)
Keep the Compose app running on http://localhost:8082, then:
    pip install -r selenium/requirements.txt
    python selenium/test_booknest.py

## 5. Report and submission (Section E)
Replace YOUR NAME / YOUR REG NO / YOUR SECTION / YOUR_DOCKERHUB_USERNAME,
take the 9 screenshots listed in screenshots/README-SCREENSHOTS.txt,
paste them into the report placeholders, export PDF, and zip everything
with the zip named YOUR REG NO (for example FA23-BSE-000.zip).
