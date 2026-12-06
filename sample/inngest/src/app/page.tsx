export default function Home() {
  return (
    <main>
      <h1>Inngest TypeScript Quick Start</h1>
      <p>
        Send a task to Inngest, inspect its durable steps, and see it complete
        after a one-second pause.
      </p>
      <p>
        Start the Inngest Dev Server at <code>http://localhost:8288</code>, then
        send a sample event with:
      </p>
      <pre>
        <code>curl -X POST http://localhost:3000/api/create-task</code>
      </pre>
    </main>
  );
}
