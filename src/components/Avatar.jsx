// Circulo con la foto del usuario (imageURL, G3) o, si no tiene, con sus iniciales.
// alt vacio porque el nombre ya se muestra al lado de la foto
const Avatar = ({ name, surname, imageURL, large = false }) => {

    const initials = `${name.charAt(0)}${surname.charAt(0)}`.toUpperCase()

    return (
        <span className={large ? 'avatar avatar-lg' : 'avatar'} aria-hidden="true">
            {imageURL ? <img src={imageURL} alt="" /> : initials}
        </span>
    )
}

export default Avatar
