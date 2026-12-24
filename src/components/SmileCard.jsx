import { Component } from "react";

class SmileCard extends Component {
  constructor(props) {
    super(props);

    this.state = {
      smiles: [
        { id: 1, emoji: "😀", votes: 0 },
        { id: 2, emoji: "😂", votes: 0 },
        { id: 3, emoji: "😍", votes: 0 },
        { id: 4, emoji: "😎", votes: 0 },
        { id: 5, emoji: "😡", votes: 0 },
      ],
      winner: null,
    };
  }

  ClickSmile = (id) => {
    const newSmiles = this.state.smiles.map((smile) => {
      if (smile.id == id) {
        return { ...smile, votes: smile.votes + 1 };
      }
      return smile;
    });
    this.setState({ smiles: newSmiles });
  };

  CheckWinner = () => {
    let winner = this.state.smiles[0];
    for (const win of this.state.smiles) {
      if (win.votes > winner.votes) {
        winner = win;
      }
    }
    this.setState({ winner: winner.emoji });
  };

  render() {
    return (
      <div>
        {this.state.smiles.map((smile) => {
          return (
            <button onClick={() => this.ClickSmile(smile.id)}>
              {smile.emoji}
              {smile.votes}
            </button>
          );
        })}
        <button onClick={this.CheckWinner}>Show Results</button>
        <h2>{this.state.winner}</h2>
      </div>
    );
  }
}

export default SmileCard;
