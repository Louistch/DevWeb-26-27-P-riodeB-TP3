import Salut from './components/Salut.jsx'
export default function App({}) {
    return (
        <div>
            <Salut prenom={"John"} name={"Doe"} />
            <Salut prenom={"Jane"} name={"Doe"} />
        </div>
    )
}