import { useSelector } from 'react-redux'
import ProfilePhoto from '../components/ProfilePhoto'
import PricingForm from '../components/PricingForm'

const Profile = () => {

  const user = useSelector((state) => state.auth.user)

  return (
    <main className="page">

      <div className="page-head">
        <div>
          <h1>Mi perfil</h1>
          <p>Lo que ven los clientes en la lista de entrenadores.</p>
        </div>
      </div>

      <div className="stack">
        <ProfilePhoto user={user} />
        <PricingForm currentPrice={user.price} />
      </div>

    </main>
  )
}

export default Profile
