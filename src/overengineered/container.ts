import 'reflect-metadata';
import { randomUUID } from 'crypto';

// Ultra-minimal DI container emulating typedi/inversify features manually
class Container {
  private singletons = new Map();
  get(token: any) {
    if(!this.singletons.has(token)){
      this.singletons.set(token, new token());
    }
    return this.singletons.get(token);
  }
}

export const container = new Container();

export abstract class DomainEvent { id = randomUUID(); ts = Date.now(); }
export class HelloWorldRequested extends DomainEvent {}
