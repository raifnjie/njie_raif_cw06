import React, { Component } from 'react';

/**
 * List - receives an items array through props and renders each one as an <li>.
 * Names are unique in this dataset, so they work as stable keys.
 */
class List extends Component {
    renderList() {
        return this.props.items.map(item => (
            <li key={item.name} className="list-item">
                <span>{item.name}</span>
                <span className={`tag tag-${item.type.toLowerCase()}`}>{item.type}</span>
            </li>
        ));
    }

    render() {
        return (
            <ul className="produce-list">
                {this.renderList()}
            </ul>
        );
    }
}

export default List;
