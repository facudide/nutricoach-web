import Avatar from './Avatar'

// Un cliente del entrenador, con sus datos y su plan
const ClientCard = ({ client }) => {
    return (
        <li className="item">
            <Avatar name={client.name} surname={client.surname} imageURL={client.imageURL} />
            <div>
                <h3>{client.name} {client.surname}</h3>
                <div className="item-meta">
                    <span>{client.age} años</span>
                    <span>{client.email}</span>
                    <span className={client.plan === 'premium' ? 'badge badge-premium' : 'badge'}>{client.plan}</span>
                </div>
            </div>
        </li>
    )
}

export default ClientCard
