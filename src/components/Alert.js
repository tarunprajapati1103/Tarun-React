import React from 'react'

function Alert(props) {
    if (props.alert === null) {
        return null;
    }
    const capitalize = (word) => {
        const lower = word.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    }
    return (
        <div>
            <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
                <strong> {props.alert.type}</strong>:{props.alert.message}
            </div>
        </div>
    )
}

export default Alert
