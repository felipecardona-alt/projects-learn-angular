# MapsApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.2.

## Project setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root (`maps-app/`) with your Mapbox access token:

```
MAPBOX_KEY=your_mapbox_token_here
```

3. Generate the environment files (`src/environments/environment.ts` and `environment.development.ts`):

```bash
npm run envs
```

`.env` and `src/environments/` are git-ignored, so each developer must create them locally. `npm start` and `npm run build` run `npm run envs` automatically, but they fail with `MAPBOX_KEY is not set` if `.env` is missing.

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
