// An absurdly layered hello world pipeline
import 'reflect-metadata';
import { container } from '../overengineered/container';
import { HelloWorldOrchestrator } from '../overengineered/orchestrator';

export default function Page() {
  const orch = container.get(HelloWorldOrchestrator);
  const value = orch.render();
  return (
    <main style={{fontFamily:'monospace',padding:40}}>
      <h1>{value}</h1>
      <p style={{maxWidth:600,lineHeight:1.4}}>
        This text was produced by a comically unnecessary dependency injection, validation,
        streaming, transformation, domain-driven, hexagonal, functional-programming inspired
        pipeline whose sole purpose is to say hello.
      </p>
    </main>
  );
}
