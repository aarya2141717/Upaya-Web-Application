# UPAYA

A community-based local service discovery and service-request frontend for Nepal. The UI includes customer and service-provider registration, local service search, provider cards, favorites, sign-in, and password reset.

## Run the frontend

From this directory:

```powershell
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000). To build and lint:

```powershell
npm.cmd run build
npm.cmd run lint
```

## Pages and structure

- `/` — local service discovery homepage
- `/register` — customer or service-provider registration
- `/login` — sign in
- `/forget-password` — password reset request
- `app/(auth)/` — authentication routes
- `components/auth/AuthForm.tsx` — shared React Hook Form UI
- `lib/dto/auth.dto.ts` — class-validator rules and matching-password validation

Forms currently validate in the browser and display “Ready to send to backend” on success. They do not create accounts or send real reset emails until connected to an API.

The NestJS backend remains in the repository root. Start it separately with `npm run start:dev` when needed.
