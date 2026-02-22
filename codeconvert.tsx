import { Component } from 'react';

// we use type for the props because it is recommended for defining the shape of the props object in React components.
type GreetingProps = {
    name: string;
};

// Annotate the component props with the type
const Greeting = ({ name }: GreetingProps) => {
  // Use the props as usual in the component
    return console.log(`Hello, ${name}!`);
};
export default Greeting;

//code:2

// we give a type for the component's state
type CounterState = {
    count: number; 
};

//we give a type for props (empty in this case)
type CounterProps = {};

//we create the class component with typed props and state
class Counter extends Component<CounterProps, CounterState> {
  //we initialize the state with correct type
state: CounterState = {
    count: 0
};

  //Method to increment the count
increment = () => {
    this.setState({ count: this.state.count + 1 });
};
  // render method
render() {
    return (
        <div>
            <p>Count: {this.state.count}</p>
            <button onClick={this.increment}>Increment</button>
        </div>
    );
}
}


