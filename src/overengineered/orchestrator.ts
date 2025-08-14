import { Greeting } from './domain';
import { pipeline, shout, addEmoji, surround, reverseTwice } from './functionalLayer';
import { HelloWorldRequested } from './container';

// Pretend event sourcing bus
const eventLog: any[] = [];

export class HelloWorldOrchestrator {
  render(){
    eventLog.push(new HelloWorldRequested());
    const g = Greeting.create({ phrase: 'Hello, World', locale: 'en-US', emphasis: 1 });
    const transform = pipeline<string>(
      x => x,
      shout,
      addEmoji,
      reverseTwice,
      surround
    );
    return transform(g.toRenderString());
  }
}
