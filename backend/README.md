# Backend documentation 

# Structure

The project was split in fourth layers

- backend.API
- backend.Infrastructure
- backend.Application
- backend.Domain

## backend.Domain

The domain is like the hearth of the application. There's all needed classes (entities and dtos).

### What's entity

An entity is a line of a table in database.
So entities is important for API because from entities it can create tables needed to store all data of API.

### What's dto

DTO (data transfer object) is useful to ensure you not send a sensible data like password.

Example : 
    an entity user store an username, a password, a phone number
    
    You don't want send the password with your api, so to ensure that you will make a dto userDto who store username and phone number
    
## backend.Infrastruture

The infrastructure will store every repository, a repository work with database and entities

## backend.Application

The applcication contains all services. 
There's entities services, these service will use repository to make action
And other services, a service for an API

## backend.API

API is entrypoint of the API where contains all controllers

Controllers only use services, would never use anything else
