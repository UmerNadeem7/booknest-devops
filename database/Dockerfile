FROM postgres:16-alpine
ENV POSTGRES_DB=booknest
ENV POSTGRES_USER=bookuser
ENV POSTGRES_PASSWORD=bookpass123
COPY init.sql /docker-entrypoint-initdb.d/init.sql
EXPOSE 5432
