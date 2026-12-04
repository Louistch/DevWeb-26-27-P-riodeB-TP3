import Salut from './components/Salut.jsx'
export default function App({}) {
    return (
        <div>
            <Salut prenom={"John"} nom={"Doe"} />
            <Salut prenom={"Jane"} nom={"Doe"} ville={"Paris"} />
        </div>
    )
}