import React from 'react';

class ErrorBoundary extends React.Component{
    constructor(props){
        super(props);
        this.state={tieneError: false};
    }

    static getDerivedStateFromError(error){
        return {tieneError: true};
    }

    componentDidCatch(error, errorInfo){
        console.error("Error capturado:", error, errorInfo);
    }

    render(){
        if(this.state.tieneError){
            return this.props.fallback || <h1>Algo salio mal</h1>;
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
