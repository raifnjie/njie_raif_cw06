import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Produce data lives in the parent and is passed down to FilteredList as a prop
const produce = [
    { name: "Apple", type: "Fruit" },
    { name: "Banana", type: "Fruit" },
    { name: "Carrot", type: "Vegetable" },
    { name: "Broccoli", type: "Vegetable" },
    { name: "Orange", type: "Fruit" },
    { name: "Spinach", type: "Vegetable" }
];

class App extends Component {
    render() {
        return (
            <div className="App">
                <header className="app-header">
                    <HelloWorld />
                    <p className="subtitle">CW-06 · React Fundamentals</p>
                </header>
                <main className="app-grid">
                    <Counter />
                    <FilteredList items={produce} />
                </main>
            </div>
        );
    }
}

export default App;
