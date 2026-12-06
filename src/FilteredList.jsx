import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

// Dropdown labels (what the user sees) mapped from data values (eventKey)
const TYPE_LABELS = {
    All: "All",
    Fruit: "Fruit",
    Vegetable: "Vegetables"
};

/**
 * FilteredList - filters the items prop by search text AND produce type,
 * then passes the matching items down to List.
 */
class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            type: "All"
        };
    }

    // Save the search text, trimmed and lowercased for case-insensitive matching
    onSearch = (event) => {
        this.setState({ search: event.target.value.trim().toLowerCase() });
    }

    // Save the selected dropdown option ("All", "Fruit", or "Vegetable")
    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    }

    // An item is shown only when it matches BOTH the search and the type
    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);
        const matchesType = this.state.type === "All"
            || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);

        return (
            <section className="card filter-list">
                <h2>Produce</h2>

                <div className="controls">
                    <label htmlFor="produce-search" className="sr-only">Search produce</label>
                    <input
                        id="produce-search"
                        type="text"
                        className="search"
                        placeholder="Search produce..."
                        onChange={this.onSearch}
                    />

                    <DropdownButton
                        id="produce-type"
                        title={`Filter: ${TYPE_LABELS[this.state.type]}`}
                        onSelect={this.onFilter}
                    >
                        <MenuItem eventKey="All">All</MenuItem>
                        <MenuItem eventKey="Fruit">Fruit</MenuItem>
                        <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                    </DropdownButton>
                </div>

                <List items={filteredItems} />

                {/* Announce empty results to screen readers without reading every row */}
                <p className="empty" role="status">
                    {filteredItems.length === 0 ? "No produce matches your filters." : ""}
                </p>
            </section>
        );
    }
}

export default FilteredList;
