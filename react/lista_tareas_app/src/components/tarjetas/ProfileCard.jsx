

const ProfileCard = (props) => {
    const name = props.name 
    const profession = props.profession
    const city = props.city

  return (
    <div className="profile-card">
      <h2>{name}</h2>
      <p>{profession}</p>
      <p>{city}</p>
    </div>
  );
};

export default ProfileCard;