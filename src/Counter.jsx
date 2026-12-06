import React, { Component } from 'react';

/**
 * Counter - keeps a number in state and increments it on each button click.
 */
class Counter extends Component {
    constructor(props) {
        super(props);

        // State is initialized in the constructor; count starts at 5
        this.state = {
            count: 5
        };
    }

    // Functional setState reads the latest pending value, so no clicks are lost
    incrementCount = () => {
        this.setState(previous => ({
            count: previous.count + 1
        }));
    }

    render() {
        return (
            <section className="card counter">
                <h2>Counter</h2>
                <p className="count" aria-live="polite">{this.state.count}</p>
                <button className="btn-accent" onClick={this.incrementCount}>
                    Increment
                </button>
            </section>
        );
    }
}

export default Counter;
