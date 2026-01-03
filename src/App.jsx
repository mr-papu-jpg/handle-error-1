import Widget from './Widget';
import ErrorBoundary from './ErrorBoundary';

function App() {
    return(
        <div>
            <nav>Mi App</nav>
            <ErrorBoundary fallback={<div>No se pudo cargar el clima.</div>}>
                <Widget/>
            </ErrorBoundary>
            <main>Contenido principal</main>
        </div>
    );
}

export default App
