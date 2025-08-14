// Domain model for a HelloWorldAggregate – absolutely unnecessary
export interface GreetingProps { phrase: string; locale: string; emphasis: number; }

export class Greeting {
  private constructor(private props: GreetingProps) {}
  static create(props: GreetingProps){
    // pretend to validate
    if(!props.phrase) throw new Error('phrase required');
    return new Greeting(props);
  }
  toRenderString(){
    return `${this.props.phrase}`.padEnd(this.props.phrase.length + this.props.emphasis,'!');
  }
}
