import { Component } from "react";

class ButtonExample extends Component {
  constructor(props) {
    super(props);

    this.state = {
      buttonStyle: "btn-warning",
    };
  }

  ChangeColor = () => {
    this.setState({
      buttonStyle: "btn-success",
    });
  };

  render() {
    return (
      <button
        className={`btn ${this.state.buttonStyle}`}
        onClick={this.ChangeColor}
      >
        Change color
      </button>
    );
  }
}

export default ButtonExample;
