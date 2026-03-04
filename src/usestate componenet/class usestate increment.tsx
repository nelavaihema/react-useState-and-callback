import { Component } from "react";

type CartState = {
  cart: number;
};

class App extends Component<{}, CartState> {
  state: CartState = {
    cart: 0,
  };

  increase = (): void => {
    this.setState({
      cart: this.state.cart + 100,
    });
  };

  render() {
    return (
      <div>
        <h1>{this.state.cart}</h1>
        <button onClick={this.increase}>Increment</button>
      </div>
    );
  }
}

export default App;