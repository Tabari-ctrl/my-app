import React, { Component } from "react";
class Counter extends Component {
  //Delete = () => {
  //this.setState({ value: this.state.value - this.state.value });
  //};
  render() {
    return (
      <div>
        <span className={this.getcolorBadge()}>{this.functionCounter()}</span>
        <button
          onClick={() => this.props.onIncreament(this.props.counter)}
          className="btn btn-secondary btn-sm m-2"
        >
          Increament
        </button>
        <button
          onClick={() => this.props.onDelete(this.props.counter.id)}
          className="btn btn-danger btn-sm m-2"
        >
          Delete
        </button>
      </div>
    );
  }
  getcolorBadge() {
    let styling = "badge m-2 bg-";
    styling += this.props.counter.value === 0 ? "warning" : "primary";
    return styling;
  }

  functionCounter() {
    let { value } = this.props.counter;
    return value === 0 ? "Zero" : value;
  }
}

export default Counter;
