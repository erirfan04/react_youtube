import React, { Component } from "react";

class Welcome1 extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div>
        <h1>Hello, {this.props.role}</h1>
        <p>Count: {this.state.count}</p>
      </div>
    );
  }
}
export default Welcome1;