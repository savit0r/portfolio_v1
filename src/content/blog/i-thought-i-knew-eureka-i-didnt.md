---
title: "I Thought I Knew Eureka. I Didn’t."
description: "Recently, I had a Java Full Stack interview."
pubDate: 2026-09-27
tags: ["software-development", "microservices", "backend-development", "spring-boot", "java"]
draft: false
---
![](https://cdn-images-1.medium.com/max/1024/1*AtdG7lanqr986DshFeJE5w.png)

Recently, I had a Java Full Stack interview.

Before the interview, I revised the usual things: Java, Spring Boot, Spring Security, REST APIs, microservices, databases, DSA, and my projects.

But there was one problem.

My project had a lot of technologies, and I didn’t have enough time to revise every single concept I had mentioned on my resume.

One of those concepts was Eureka Service Discovery.

And, of course, that was the first topic the interviewer picked.

The first question was about Eureka.

Then came another.

Then another.

I could answer some of them, but not all.

That’s when I realised something:

> ***Adding a technology to a project and actually understanding why it is there are two different things.***

So instead of memorising a few Eureka definitions before the next interview, I decided to understand it properly.

I spent the next two days learning it and building a small project around it.

This is what finally made Eureka click for me.

No BS. Just Eureka, explained the way I finally understood it.

### First, What Problem Does Eureka Solve?

Let’s say we have three microservices:

- User Service
- Order Service
- Payment Service

Suppose Order Service needs to call User Service.

The simplest approach would be:

```
http://localhost:8081/users
```

Order Service knows that User Service is running on port 8081.

Fine.

But what happens when the application becomes larger?

Maybe User Service is deployed on another machine.

Maybe its IP changes.

Maybe we run three instances of User Service:

```
User Service → 10.0.0.10:8081
User Service → 10.0.0.11:8081
User Service → 10.0.0.12:8081
```

Now Order Service shouldn’t have to maintain a list of IP addresses.

This is the problem service discovery tries to solve.

Instead of asking:

> *“What is the IP address of User Service?”*

we ask:

> *“Where can I find User Service?”*

That’s a very small change in wording, but it’s the core idea behind service discovery.

### What Is Service Discovery?

Service discovery is a mechanism that allows services in a distributed system to find the network location of other services dynamically.

Instead of hard-coding:

```
USER-SERVICE → 10.0.0.10:8081
```

we use a logical service name:

```
USER-SERVICE
```

Something else maintains the mapping between that name and the actual running instances.

That “something else” is a service registry.

And in our case, that registry is Eureka.

### So What Exactly Is Eureka?

Eureka is a service registry and service discovery solution originally developed by Netflix.

In a Spring Cloud application, we can run a Eureka Server that maintains information about registered services.

Our architecture might look like this:

```
Eureka Server
                         |
                  Service Registry
                         |
              +----------+----------+
              |                     |
              ↓                     ↓
        User Service          Order Service
           :8081                  :8082
```

The important thing to understand is that Eureka isn’t the User Service or Order Service.

It is the place where information about those services is registered.

Think of it as a directory.

If I ask:

> *“Where is User Service?”*

Eureka can provide the available instances.

### Eureka Server vs Eureka Client

This was one of the things I had to make clear in my head.

### Eureka Server

The Eureka Server acts as the service registry.

It maintains information about services that have registered themselves.

For example:

```
USER-SERVICE    → localhost:8081
ORDER-SERVICE   → localhost:8082
PAYMENT-SERVICE → localhost:8083
```

### Eureka Client

A Eureka Client is a microservice that communicates with the Eureka Server.

For example:

```
User Service
     ↓
Eureka Client
     ↓
Eureka Server
```

The client can register its own instance and discover other services.

So a service can be both:

- a Eureka Client
- a consumer of another service

For example:

```
ORDER-SERVICE
```

```
Registers itself with Eureka
           +
Discovers USER-SERVICE
```

### What Happens When a Service Starts?

Let’s say User Service starts.

It has:

```
spring.application.name=user-service
```

and runs on:

```
localhost:8081
```

When the application starts, the Eureka client registers the instance with the Eureka Server.

Conceptually:

```
User Service
     |
     | "I am USER-SERVICE"
     | "I am running on port 8081"
     ↓
Eureka Server
```

Eureka now has information about that instance.

The registry can conceptually be thought of as:

```
SERVICE          | INSTANCE
-----------------|----------------
USER-SERVICE     | localhost:8081
```

This process is called service registration.

### What Is the Service Registry?

The service registry is essentially the information Eureka maintains about available service instances.

For example:

```
USER-SERVICE
├── instance 1 → :8081
├── instance 2 → :8083
└── instance 3 → :8084
```

```
ORDER-SERVICE
└── instance 1 → :8082
```

The important part is that the registry isn’t just storing service names.

It needs information about the actual instances that can receive requests.

### But How Does Eureka Know a Service Is Still Alive?

This was another question I couldn’t answer properly in the interview.

The answer is heartbeat, or more precisely, lease renewal.

A registered service periodically sends renewal information to Eureka.

Conceptually:

```
User Service
     |
     | "I'm still alive"
     ↓
  Eureka
```

As long as the service continues renewing its lease, Eureka knows that the instance is still participating in the registry.

This is important because simply registering a service once isn’t enough.

Imagine User Service crashes tomorrow.

Eureka needs some way to eventually realize that the instance is no longer available.

That’s where the lease and renewal mechanism becomes important.

### What Happens If a Service Goes Down?

Let’s say we have:

```
USER-SERVICE
localhost:8081
```

It is registered with Eureka and sending renewals normally.

Then the application crashes.

The service can no longer send its renewals.

So the sequence becomes:

```
Heartbeat
Heartbeat
Heartbeat
Heartbeat
    X
    X
    X
```

Eureka eventually sees that the instance hasn’t renewed its lease within the configured expiration period.

The instance can then be considered unavailable and removed from the registry.

One important detail:

Eureka does not necessarily remove a dead service immediately.

There is a detection and expiration period involved.

That distinction matters in an interview.

Instead of saying:

> *“Eureka immediately detects when a service goes down.”*

A more accurate explanation is:

> *“The service periodically renews its lease with Eureka. If Eureka stops receiving those renewals, the instance eventually expires according to the configured lease behavior.”*

### Now Comes Service Discovery

Registration tells Eureka:

> *“I exist.”*

Heartbeat tells Eureka:

> *“I’m still alive.”*

But we haven’t answered the other half of the problem:

> *“How does one service find another?”*

Let’s say Order Service needs User Service.

Order Service doesn’t need to know:

```
10.0.0.12:8081
```

beforehand.

Instead, it can ask the discovery mechanism:

```
Where is USER-SERVICE?
```

Eureka can return the available instances.

For example:

```
USER-SERVICE
```

```
localhost:8081
localhost:8083
localhost:8084
```

Now Order Service has information about where it can send the request.

That’s service discovery.

### Registration vs Discovery

These two concepts sound similar, so I found it useful to separate them.

### Registration

A service tells Eureka about itself.

```
USER-SERVICE
     |
     ↓
  Eureka
```

### Discovery

A service asks Eureka about another service.

```
ORDER-SERVICE
     |
     ↓
  Eureka
     |
     ↓
USER-SERVICE instances
```

So:

> ***Registration = “Here I am.”***

> ***Discovery = “Where are you?”***

That simple distinction helped me understand the entire system.

### What If There Are Multiple Instances?

This is where service discovery becomes much more useful.

Suppose our User Service has three instances:

```
USER-SERVICE
```

```
Instance 1 → :8081
Instance 2 → :8083
Instance 3 → :8084
```

All three belong to the same logical service:

```
USER-SERVICE
```

Eureka maintains information about those instances.

Now Order Service asks:

```
Where is USER-SERVICE?
```

The discovery mechanism can provide the available instances.

Something else, such as a load-balancing component, can then select an instance for the request.

This is an important distinction:

Eureka provides service discovery.

It is not itself the thing that should be described simply as “the load balancer.”

> ***Eureka and API Gateway Are Not the Same Thing***

### The Five Things I Now Remember About Eureka

After going through the implementation, I stopped trying to memorize Eureka as a collection of annotations and configuration properties.

I remember five concepts.

### 1. Eureka Server

> *The service registry.*

### 2. Eureka Client

> *The microservice that registers itself and can discover other services.*

### 3. Service Registration

A service tells Eureka:

> *“This is who I am and where I am running.”*

### 4. Heartbeat / Lease Renewal

A service periodically tells Eureka:

> *“I’m still alive.”*

### 5. Service Discovery

Another service asks:

> *“Where can I find USER-SERVICE?”*

That’s basically the core of Eureka.

### The Complete Flow

Putting everything together:

```
1. User Service starts
          ↓
2. Registers with Eureka
          ↓
3. Eureka stores its instance information
          ↓
4. User Service periodically renews its lease
          ↓
5. Order Service needs User Service
          ↓
6. Order Service performs service discovery
          ↓
7. Available User Service instances are returned
          ↓
8. Request is sent to an available instance
          ↓
9. User Service goes down
          ↓
10. Renewals stop
          ↓
11. Lease eventually expires
          ↓
12. Instance becomes unavailable in the registry
```

Once I understood this flow, Eureka stopped looking like another Spring annotation I needed to remember.

It became a simple system with a clear purpose:

> ***Services register where they are, keep renewing their registration, and other services discover them by name instead of relying on hard-coded addresses.***

### The biggest lesson for me wasn’t actually Eureka.

It was this:

> ***If a technology is in your project, don’t just know what it is. Know why you used it and what problem it solves.***

I had written microservices and Eureka on my resume, but when the interviewer started asking questions around service registration, heartbeats, discovery, and service failures, I realized I had only learned the surface.

Building the small project changed that.

And honestly, failing to answer those questions was probably the reason I finally understood Eureka properly.

Here’s the GitHub repo for the hands-on project I built while learning and understanding Eureka:

🔗 [https://github.com/savit0r/EUREKA](https://github.com/savit0r/EUREKA)

---

*Originally published on [Medium](https://medium.com/@techrow_v0/i-thought-i-knew-eureka-i-didnt-0b024753feec).*
