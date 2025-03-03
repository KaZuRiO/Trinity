# Trinity Project

The project has 3 parts :
 - Website
 - Mobile
 - API

Website and Mobile use API to connect to database or apis

## Requirement 

- docker
    To start all services related with Website and API
- npm/npx : > 11.1.0  


## Launch project

### Website and API

```
docker compose -f docker-compose.dev.yml --env-file .env.local up
```

If you don't have .env.local file please make a copy of .env and rename it .env.local

DO NOT UPDATE .env FILE 

### Mobile

Mobile application was made with expo, ensure you've installed it.


```
npx expo start
```

