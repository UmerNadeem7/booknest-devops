SCREENSHOT CHECKLIST - take these yourself, do not reuse anyone else's screenshots

01-containers-running.png   docker compose ps / docker ps (3 containers running)
02-app-homepage.png         http://localhost:8082 homepage with sample books
03-add-book.png             after adding a new book
04-github-actions.png       GitHub Actions pipeline, all 4 stages green
05-dockerhub-images.png     Docker Hub showing 3 booknest repositories
06-kubectl-pods.png         kubectl get pods -n booknest (all Running)
07-kubectl-services.png     kubectl get svc -n booknest
08-kubernetes-app.png       app at http://localhost:30082
09-selenium-tests.png       Selenium test run, 4 tests passed

After taking them, paste them into the report replacing each placeholder,
then export the report to PDF again.
