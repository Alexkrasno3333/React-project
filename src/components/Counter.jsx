import { Component } from "react";

class Counter extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }
  increment = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };
  decrement = () => {
    if (this.state.count > 0) {
      this.setState({
        count: this.state.count - 1,
      });
    }
  };
  resert = () => {
    this.setState({
      count: (this.state.count = 0),
    });
  };
  render() {
    return (
      <div>
        <h2>{this.state.count}</h2>
        <button className="btn btn-primary" onClick={this.increment}>
          +1
        </button>
        <button className="btn btn-primary" onClick={this.decrement}>
          -1
        </button>
        <button className="btn btn-primary" onClick={this.resert}>
          resert
        </button>
      </div>
    );
  }
}

export default Counter;
