import React, { Component } from "react";

class CounterLifeCycle extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log("Constructor called");
  }

  componentDidMount() {
    console.log("ComponentDidMount called");
  }

  componentDidUpdate() {
    console.log("ComponentDidUpdate called");
  }

  componentWillUnmount() {
    console.log("ComponentWillUnmount called");
  }

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    console.log("Render called");
    return (
      <div>
        <h2>Counter Value: {this.state.count}</h2>
        <button onClick={this.handleClick}>Increase Count</button>
      </div>
    );
  }
}

export default CounterLifeCycle;
