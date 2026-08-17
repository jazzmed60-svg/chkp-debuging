function User({ name, profession }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold">{name}</h2>

      <p className="text-gray-600 mt-2">{profession}</p>
    </div>
  );
}

export default User;
