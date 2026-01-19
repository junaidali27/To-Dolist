import { Component } from "react";
import "./App.css";
class App extends Component {
  state = {
    newitem: "",
    list: [],
  };
  updateinput = (key, value) => {
    this.setState({ [key]: value });
  };
  additem = () => {
    const newitem = {
      id: 1 + Math.random(),
      value: this.state.newitem,
    };
    this.setState({
      list: [...this.state.list, newitem],
      newitem: "",
    });
    console.log(this.state.list);
  };
  deleteitem = (id) => {
    const newitem = this.state.list.filter((item) => item.id !== id);
    this.setState({ list: newitem });
  };
  render() {
    return (
      <>
        <h1>To Do List</h1>
        <div className="main-container">
          <input
            type="text"
            placeholder="enter your plane"
            value={this.state.newitem}
            onChange={(e) => this.updateinput("newitem", e.target.value)}
          />
          <button className="hp" onClick={this.additem}>
            Add
          </button>
          <div className="ml">
            <ul>
              {this.state.list.map((item) => (
                <li key={item.id}>
                  {item.value}
                  <button
                    className="ph"
                    onClick={() => this.deleteitem(item.id)}
                  >
                    Del
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </>
    );
  }
}
export default App;
