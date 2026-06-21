export default function SomeUserProfileComponent({ user }) {
  return (
    <div>
      <h3>{user?.name ?? 'Guest'}</h3>
    </div>
  );
}
