export default function Salut({ prenom, nom, ville }) {

    return (
        ville
        ? <p>Bonjour {nom} {prenom} de {ville}. Bienvenu au reactcamp!</p>
        : <p>Bonjour {nom} {prenom}. Bienvenu au reactcamp!</p>
    )
}