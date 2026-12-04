import Salut from './components/Salut.jsx'
import Carte from './components/Carte.jsx'
export default function App({}) {
    return (
        <div>
            <Salut prenom={"John"} nom={"Doe"} />
            <Salut prenom={"Jane"} nom={"Doe"} ville={"Paris"} />

            <Carte ClassName={"carte-sombre"}>
                <Salut prenom={"Jane"} nom={"Doe"} ville={"Paris"} />
                <Salut prenom={"John"} nom={"Doe"} />
                <Salut prenom={"Jane"} nom={"Doe"} ville={"Paris"} />
            </Carte>
        </div>
    )
}