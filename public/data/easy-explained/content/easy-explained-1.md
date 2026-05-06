You build your first real application as a junior developer. Locally, everything works. You are proud, you deploy it, and suddenly the app cannot connect to the database. Many developers know that moment.

That was one of the problems I struggled with when I started out. The issue was not only the bug itself, but that I did not yet understand how all the moving parts worked together, especially the difference between build time and runtime. In this article, I want to explain that difference in simple words and build a clearer mental model around it.

Looking back, the failed database connection was only the symptom. When I first came across **build time** and **runtime**, I did what most people do: I looked up the definitions and assumed I understood them.

- **Build time** is the moment when your application is built from source code.
- **Runtime** is the moment when your application is actually running.

That explanation is not wrong. It is just incomplete.

For me, it only started to make sense once I stopped looking at the terms in isolation and started looking at the system around them: frontend, backend, pipeline, deployment, browser, and server.

It is like reading that a wheel spins around its axis. That is true, but you only really understand the wheel once you see what it does as part of a car.

Context matters.

## The System Around It

In this article, we will work with a simple fullstack setup. We have a frontend application and a backend application, both starting on our local machine. After we finish them locally, we deploy them through a pipeline to the cloud, in my case Azure, where a service runs the backend and serves the frontend to users.
After writing our applications, we need to configure them. Our frontend has to interact with our backend, so it needs to know where the backend is running in order to request information. The backend also needs configuration, for example for databases, ports, or other services.

In our local environment, we could hardcode these values for testing purposes. But later, when the applications are deployed, this becomes a problem because URLs and other settings change from environment to environment. So we need a more flexible solution.

For our frontend application, the important build step does not necessarily happen on our local machine. In many real projects, including this setup, the production build happens inside the pipeline.

Locally, we write and test our code. But the final frontend artifact is created later, when the pipeline runs the production build command.

At that moment, Vite creates the production-ready frontend files. During this step, Vite also reads the frontend environment values and injects them into the built output. That means these values become part of the final frontend application.

This is the key point: once the frontend has been built, those values are fixed inside the artifact. Changing them later does not change the already built frontend. To use different values, the frontend has to be built again.

That is why frontend configuration is often a build-time concern. The important part is not whether the build happens locally or in the pipeline. The important part is when the values are read. In this case, they are read during the build step.

For our backend, we have a different setup. Unlike the frontend, the backend is not usually delivered to the user as a built bundle of static files. Instead, it runs as a process on a server we control.

The backend can also have a build step, for example when we create a Docker image or prepare it for deployment. But the important difference is that many backend configuration values are not fixed into the application in the same way as in the frontend.

Instead, the backend often reads its environment values when the server process starts. That means if we stop the backend, change the variables, and start it again, it can use the new values without rebuilding the whole application.

That is why backend configuration is often a runtime concern. The important part is not whether there was a build somewhere in the process. The important part is that the values are often read when the application starts or runs on the server.

A pipeline variable may be used to build the frontend. In that case, it acts like a build-time value. Another pipeline variable may be used to deploy infrastructure. In that case, it is a deployment value. And another variable may be passed into the backend container or server process, where it becomes a runtime value.

So the pipeline itself is not automatically “build time” or “runtime”. It depends on what the pipeline is doing with the value.

This is very important to understand. A variable inside a pipeline is just a value in a process. Its meaning depends on when and where it is finally consumed.

Once our software is deployed, frontend and backend behave differently.

The frontend is usually built first and then served as static files. That means the code from our frontend is sent to the user’s device when they open the website. This can happen, for example, through Nginx, which simply delivers the built frontend files to every device requesting them.

The backend, on the other hand, runs on the server side. Unlike the frontend, it is not sent to the user. It stays on our server, inside our infrastructure, where we control the code and the environment in which it runs.

So in production, the frontend is delivered to the user, while the backend keeps running on the server.

That is the point where the key difference becomes visible: the frontend runs on the user’s device, the backend runs on our server.

Frontend code is sent to the browser. That means the user receives it and the user’s device executes it. The frontend must already contain everything it needs in order to work correctly in that environment.

Backend code is different. The backend is executed on a server we control. We decide how it starts, which variables it gets, and how it is monitored. The user does not receive the backend source code as part of using the app.

That is why frontend and backend configuration behave differently so often.

The frontend usually needs public values prepared before delivery. The backend can often read its values later, when it starts or runs on the server.

This leads to one of the most important practical rules in web development:

Never put secrets into the frontend.

Why? Because anything included in frontend code is delivered to the user. If it is delivered to the user, it must be treated as visible.

That means API secrets, private keys, sensitive business logic, pricing rules, payment decisions, and authentication checks must not rely on the frontend alone.

The frontend can send requests and display information. But all critical decisions must be enforced by the backend.

This is also why understanding the whole system matters. If you understand that frontend code is delivered to the user’s device and can be inspected there, then it becomes much easier to understand why security-relevant logic must stay in the backend.

So build time versus runtime is not only a technical topic. It also has direct security consequences. If you misunderstand where code runs and where values are exposed, you can easily design insecure applications.

## The Practical Mental Model

If you want one simple rule to remember all of this, use this question:

Who reads the variable, and when?

If the value is read by a build tool while creating the final app artifact, then it is a build-time concern.

If the value is read by the already running application on the server, then it is a runtime concern.

And if the value appears in a pipeline, you still have to ask what the pipeline is doing with it:

is it building, deploying, or passing it into a running service?

That is the most useful mental model.

Build time means the value is needed while packaging the application.
Runtime means the value is needed while the application is already running.

Thanks for reading 