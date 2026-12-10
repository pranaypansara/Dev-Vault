function ProfilePicture() {
  const imageUrl = "./src/assets/vite.svg";

  const handleClick = () => console.log("OUCH!");

  return <img onClick={handleClick} src={imageUrl}></img>;
}

export default ProfilePicture;
